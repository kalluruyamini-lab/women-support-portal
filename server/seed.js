// Run once: npm run seed  (creates the admin and 8 sample resources)
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const connectDB = require('./config/db');
const Admin = require('./models/Admin');
const Resource = require('./models/Resource');

// Verify every number and link on the official website before submitting.
const samples = [
  { title: 'Protection of Women from Domestic Violence Act, 2005', category: 'Rights',
    description: 'A law that gives women protection and civil remedies against physical, emotional, sexual and economic abuse at home.',
    websiteLink: 'https://www.indiacode.nic.in' },
  { title: 'Sexual Harassment at Workplace (POSH) Act, 2013', category: 'Rights',
    description: 'A law to prevent and redress sexual harassment at the workplace. Complaints can also be filed through the SHe-Box portal.',
    websiteLink: 'https://shebox.wcd.gov.in' },
  { title: 'Pradhan Mantri Matru Vandana Yojana (PMMVY)', category: 'Scheme',
    description: 'A government maternity benefit scheme that gives cash support to eligible pregnant women and lactating mothers.',
    websiteLink: 'https://pmmvy.wcd.gov.in' },
  { title: 'Mission Shakti', category: 'Scheme',
    description: 'A Ministry of Women and Child Development programme for the safety, security and empowerment of women.',
    websiteLink: 'https://missionshakti.wcd.gov.in' },
  { title: 'Women Helpline', category: 'Helpline',
    description: 'A 24x7 helpline that links women facing violence or distress to police, hospitals and One Stop Centres.',
    contactNumber: '181', websiteLink: 'https://www.myscheme.gov.in/schemes/whl-181' },
  { title: 'NCW Women Helpline', category: 'Helpline',
    description: 'A 24x7 helpline of the National Commission for Women for complaints about violence against women. In an emergency call 112.',
    contactNumber: '14490', websiteLink: 'https://www.ncw.gov.in/ncw-cells/ncw-women-helpline/' },
  { title: 'National Commission for Women (NCW)', category: 'Organization',
    description: 'The national statutory body that protects and promotes the interests of women and handles complaints.',
    contactNumber: '14490', websiteLink: 'https://www.ncw.gov.in' },
  { title: 'National Legal Services Authority (NALSA)', category: 'Organization',
    description: 'Provides free legal aid to eligible people, including women, through legal services authorities across India.',
    contactNumber: '15100', websiteLink: 'https://nalsa.gov.in' }
];

(async () => {
  try {
    const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
    if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
    await connectDB();
    const email = ADMIN_EMAIL.toLowerCase();
    if (!(await Admin.findOne({ email }))) {
      await Admin.create({ name: 'Admin', email, password: await bcrypt.hash(ADMIN_PASSWORD, 10) });
      console.log('Admin created');
    }
    if ((await Resource.countDocuments()) === 0) {
      await Resource.insertMany(samples);
      console.log('Sample resources added');
    }
  } catch (err) {
    console.error(err.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();
