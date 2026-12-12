let slots = [
  {
    id: crypto.randomUUID(),
    timeSlot: "09h00 - 10h00",
    available: true
  },
  {
    id: crypto.randomUUID(),
    timeSlot: "10h00 - 11h00",
    available: true
  },
  {
    id: crypto.randomUUID(),
    timeSlot: "14h00 - 15h00",
    available: false
  }
];

export function getAllSlotsModel() {
  return slots;
}

export function reserveSlotModel(id) {
  const slot = slots.find(s => s.id == id);

  if (!slot) {
    return null;
  }

  if (slot.available == false) {
    return false;
  }

  slot.available = false;
  return slot;
}