import Announcement from "../models/Announcement.js";

//  Get all announcements
export const getAllAnnouncements = async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ date: -1 });
    res.json(announcements);
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};

//  Create new announcement
export const createAnnouncement = async (req, res) => {
  const { title, description } = req.body;

  try {
    const newAnnouncement = await Announcement.create({ title, description });
    res.status(201).json(newAnnouncement);
  } catch (err) {
    res.status(400).json({ message: "Invalid data" });
  }
};

//  Update existing announcement
export const updateAnnouncement = async (req, res) => {
  try {
    const updatedAnnouncement = await Announcement.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedAnnouncement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    res.json(updatedAnnouncement);
  } catch (err) {
    res.status(400).json({ message: "Invalid data or server error" });
  }
};

//  Delete announcement
export const deleteAnnouncement = async (req, res) => {
  try {
    const deletedAnnouncement = await Announcement.findByIdAndDelete(req.params.id);

    if (!deletedAnnouncement) {
      return res.status(404).json({ message: "Announcement not found" });
    }

    res.json({ message: "Announcement deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server Error" });
  }
};
