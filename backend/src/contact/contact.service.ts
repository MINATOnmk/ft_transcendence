import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { ILike, Repository } from "typeorm";
import {
  ContactMessage,
  ContactStatus,
  ContactType,
} from "./entities/contact-message.entity.js";
import { CreateContactMessageDto } from "./dto/create-contact-message.dto.js";
import { QueryContactMessagesDto } from "./dto/query-contact-messages.dto.js";
import { UpdateContactStatusDto } from "./dto/update-contact-status.dto.js";

@Injectable()
export class ContactService {
  constructor(
    @InjectRepository(ContactMessage)
    private readonly contactRepository: Repository<ContactMessage>,
  ) {}

  async create(dto: CreateContactMessageDto) {
    const contactMessage = new ContactMessage();
    contactMessage.type = dto.type;
    contactMessage.first_name = dto.first_name;
    contactMessage.last_name = dto.last_name;
    contactMessage.email = dto.email;
    contactMessage.message = dto.message;

    if (dto.phone) {
      contactMessage.phone = dto.phone;
    } else {
      contactMessage.phone = null;
    }

    // only reports have a category
    if (dto.type === ContactType.REPORT && dto.category) {
      contactMessage.category = dto.category;
    } else {
      contactMessage.category = null;
    }

    const savedMessage = await this.contactRepository.save(contactMessage);

    return { message: "Your message has been sent.", id: savedMessage.id };
  }

  async findAll(dto: QueryContactMessagesDto) {
    const page = dto.page;
    const limit = dto.limit;

    // filters that are always applied
    const filters: any = {};
    if (dto.type) {
      filters.type = dto.type;
    }
    if (dto.status) {
      filters.status = dto.status;
    }

    // if there is a search, look in first name OR last name OR email
    let where: any = filters;
    if (dto.search && dto.search.trim() !== "") {
      const search = "%" + dto.search.trim() + "%";
      where = [
        { ...filters, first_name: ILike(search) },
        { ...filters, last_name: ILike(search) },
        { ...filters, email: ILike(search) },
      ];
    }

    let sortOrder: "ASC" | "DESC" = "DESC";
    if (dto.sortOrder) {
      sortOrder = dto.sortOrder;
    }

    const [messages, total] = await this.contactRepository.findAndCount({
      where: where,
      skip: (page - 1) * limit,
      take: limit,
      order: { created_at: sortOrder },
    });

    const totalPages = Math.ceil(total / limit);

    return {
      data: messages,
      meta: {
        totalItems: total,
        itemCount: messages.length,
        itemsPerPage: limit,
        totalPages: totalPages,
        currentPage: page,
        hasNextPage: page < totalPages,
        hasPreviousPage: page > 1,
      },
    };
  }

  async countNew() {
    const clinicRequests = await this.contactRepository.count({
      where: { type: ContactType.CLINIC_REQUEST, status: ContactStatus.NEW },
    });

    const reports = await this.contactRepository.count({
      where: { type: ContactType.REPORT, status: ContactStatus.NEW },
    });

    return { data: { clinicRequests: clinicRequests, reports: reports } };
  }

  async updateStatus(id: string, dto: UpdateContactStatusDto) {
    const contactMessage = await this.contactRepository.findOne({
      where: { id: id },
    });

    if (!contactMessage) {
      throw new NotFoundException("Message not found");
    }

    contactMessage.status = dto.status;
    const updatedMessage = await this.contactRepository.save(contactMessage);

    return { data: updatedMessage };
  }

  async remove(id: string) {
    const contactMessage = await this.contactRepository.findOne({
      where: { id: id },
    });

    if (!contactMessage) {
      throw new NotFoundException("Message not found");
    }

    await this.contactRepository.remove(contactMessage);

    return { message: "Message deleted" };
  }
}
