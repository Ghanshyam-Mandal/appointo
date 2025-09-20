const doctorModel = require('../models/doctorModel');

const changeAvailability = async (req, res) => {
  try {
    const { docId } = req.body;
    const docData = await doctorModel.findById(docId);
    if (!docData) {
      return res
        .status(404)
        .json({ success: false, message: 'Doctor not found' });
    }

    docData.available = !docData.available;
    await docData.save();

    res.status(200).json({
      success: true,
      message: 'Availability changed',
      doctor: docData,
    });
  } catch (e) {
    console.log(e);
    res.status(400).json({
      success: false,
      message: e.message,
    });
  }
};
const doctorList = async (req, res) => {
  try {
    const doctors = await doctorModel.find({}).select(['-password', '-email']);
    res.status(200).json({
      success: true,
      doctors,
    });
  } catch (e) {
    console.log(e);
    res.json({ success: false, message: e.message });
  }
};

module.exports = { changeAvailability, doctorList};
