require('dotenv').config();
const tableService = require('../services/TableService');
const express = require('express');

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const records = await tableService.get(process.env.USER_TABLE_ID);
    res.json(records);
  } catch (error) {
    console.error('Ошибка получения пользователей:', error);
    res.status(500).json({ message: 'Ошибка получения пользователей' });
  }
});

router.get('/getById', async (req, res) => {
  const { id } = req.query;
  
  if (!id) {
    return res.status(400).json({ message: 'Не указан ID пользователя' });
  }
  
  try {
    const filter = `?filterByFormula={UserId}="${id}"`;
    const records = await tableService.get(process.env.USER_TABLE_ID, filter);
    
    if (!records.records || records.records.length === 0) {
      return res.status(404).json({ message: 'Пользователь не найден' });
    }
    
    res.json(records.records[0]);
  } catch (error) {
    console.error('Ошибка получения пользователя:', error);
    res.status(500).json({ message: 'Ошибка получения пользователя' });
  }
});

module.exports = router;