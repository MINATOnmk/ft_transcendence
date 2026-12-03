import { setSeederFactory } from "typeorm-extension";
import { Slot } from "@/slots/entities/slot.entity.js";
import { faker } from "@faker-js/faker";

export const slotFactory = setSeederFactory(Slot, () => {
  const slot = new Slot();

  slot.date = faker.date.soon({ days: 30 }).toISOString().slice(0, 10);

  return slot;
});