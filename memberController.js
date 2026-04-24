import { Member } from "../models/Member.js";

export const getMembers = async (req, res) => {
  try {
    const members = await Member.find();
    res.json(members);
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};

export const getMemberById = async (req, res) => {
  try {
    const member = await Member.findById(req.params.id);
    if (member) res.json(member);
    else res.status(404).json({ error: "Not Found" });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};

export const createMember = async (req, res) => {
  try {
    const memberData = {
      ...req.body,
      hobbies: req.body.hobbies ? req.body.hobbies.split(",").map(h => h.trim()) : [],
      image: req.file ? `/uploads/${req.file.filename}` : null
    };
    const newMember = await Member.create(memberData);
    res.status(201).json(newMember);
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
};
