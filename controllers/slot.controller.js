import {
  getAllSlotsModel,
  reserveSlotModel
} from '../models/slot.model.js';

export function getAllSlots(req, res) {
  const slots = getAllSlotsModel();
  return res.status(200).json(slots);
}

export function reserveSlot(req, res) {
  const id = req.params.id;

  if (!id || id.length !== 36) {
    return res.status(400).json({ message: "Identifiant invalide" });
  }

  const slot = reserveSlotModel(id);

  if (slot === null) {
    return res.status(404).json({ message: "Créneau introuvable" });
  }

  if (slot === false) {
    return res.status(409).json({ message: "Ce créneau est déjà réservé" });
  }

  return res.status(200).json({
    message: "Réservation effectuée avec succès",
    slot: slot
  });
}