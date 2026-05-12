require('dotenv').config();
const tableService = require('../services/TableService');
const express = require('express');

const router = express.Router();

router.get('/auth', async (req, res) => {
  const { email, password } = req.query;

  if (!email || !password) {
    return res.status(400).json({ message: 'Не заполнены обязательные поля' });
  }

  try {
    const filter = `?filterByFormula=AND({Email}='${email}',{Password}='${password}')`;
    const records = await tableService.get(process.env.LOGIN_TABLE_ID, filter);
    console.log('records ', record)
    if (!records.records || records.records.length === 0) {
      return res.status(401).json({ message: 'Пользователь не найден', userId: 0 });
    }

    const record = records.records[0];
    const userId = record.fields.UserId?.[0] || null;
    const recordId = record.id;

    res.status(200).json({ 
      message: 'Успешная авторизация', 
      userId,
      recordId 
    });
  } catch (error) {
    console.error('Ошибка авторизации:', error);
    res.status(500).json({ message: 'Ошибка сервера' });
  }
});

module.exports = router;