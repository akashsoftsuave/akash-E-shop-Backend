const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Users = require('../../database/model/users');
const moment = require('moment');
const Token = require('../../database/model/token');
require('dotenv').config();

const JWT_SECRET = process.env.JWT_SECRET;

exports.login = async (email, password) => {
  const user = await Users.findOne({ where: { email } });

  if (!user) {
    return null;
  }

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    return null;
  }

  const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, {
    expiresIn: '1d',
  });
  await Token.create({
    user_id: user.userid,
    token: token,
    created_at: moment().format("YYYY-MM-DD HH:mm:ss")
  });

  return { token, user: { id: user.id, email: user.email } };
};

exports.register = async (name, email, password, role) => {
  const hashedPassword = await hashPassword(password);
  const createAt = moment().format("YYYY-MM-DD HH:mm:ss")

  const newUser = await Users.create({
    userid: 0,
    name: name,
    email: email,
    password: hashedPassword,
    role: role,
    created_at: createAt
  });
  return newUser;
}

async function hashPassword(plainPassword) {
  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
  return hashedPassword;
}

exports.logout = async (tokenValue) => {
  const token = await Token.findOne({ where: { token: tokenValue } });
  if (!token) {
    throw new Error('Invalid token');
  }
  await Token.destroy({ where: { token: tokenValue } });
  return true;
}