import { Booking } from '@/booking/entities/booking.entity.js';
import { BookingStatus } from '@/booking/enums/booking-status.enum.js';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Server } from "socket.io";

@Injectable()
export class QueueService {
  private server?: Server;

  constructor(
    @InjectRepository(Booking)
    private readonly bookingRepository: Repository<Booking>,
  ) {}

  setServer(server: Server) {
    this.server = server;
  }

  async broadcastDoctorQueue(doctorId: string, date: string) {
    const queue = await this.getDoctorQueue(doctorId, date);
    this.server
      ?.to(`doctor:${doctorId}:${date}`)
      .emit("queue:updated", queue);
    return queue;
  }

  async getDoctorQueue(doctorId: string, date: string) {
    const bookings = await this.bookingRepository.find({
      where: {
        slot: {
          doctor_id: doctorId,
          date,
        },
      },
      relations: {
        slot: true,
        patient: true,
      },
      order: {
        created_at: "ASC",
      },
    });

    const activeStatuses = new Set([
      BookingStatus.PENDING,
      BookingStatus.CHECKEDIN,
    ]);
    const currentQueue = bookings.findIndex((booking) =>
      activeStatuses.has(booking.status),
    ) + 1;

    return bookings
      .filter((booking) => activeStatuses.has(booking.status))
      .map((booking) => ({
      bookingId: booking.id,
      patientId: booking.patient_id,
      queueNumber: bookings.findIndex(
        (candidate) => candidate.id === booking.id,
      ) + 1,
      currentQueue: currentQueue || null,
      patientsAhead: Math.max(
        bookings.findIndex((candidate) => candidate.id === booking.id) + 1 -
          (currentQueue || 1),
        0,
      ),
      status: booking.status,
      }));
  }

  async getPatientQueue(patientId: string) {
    const bookings = await this.bookingRepository.find({
      where: { patient_id: patientId },
      relations: { slot: true },
      order: { created_at: "ASC" },
    });

    const queueKeys = [
      ...new Set(
        bookings.map(
          (booking) => `${booking.slot.doctor_id}:${booking.slot.date}`,
        ),
      ),
    ];

    const queues = await Promise.all(
      queueKeys.map((key) => {
        const [doctorId, date] = key.split(":");
        return this.getDoctorQueue(doctorId, date);
      }),
    );

    return {
      bookings,
      queues,
      patient_bookings: bookings.map((booking) => {
        const queue = queues.find((candidate) =>
          candidate.some((item) => item.bookingId === booking.id),
        );
        const queueItem = queue?.find(
          (item) => item.bookingId === booking.id,
        );

        return {
          booking_id: booking.id,
          doctor_id: booking.slot.doctor_id,
          date: booking.slot.date,
          status: booking.status,
          queue_number: queueItem?.queueNumber ?? null,
          patients_ahead: queueItem?.patientsAhead ?? null,
          current_queue: queueItem?.currentQueue ?? null,
        };
      }),
    };
  }
}
