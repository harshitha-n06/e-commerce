const express = require('express')

const router = express.Router()

const authMiddleware = require('../middleware/authMiddleware')

const adminMiddleware = require('../middleware/adminMiddleware')

router.get(
  '/profile',
  authMiddleware,
  (req, res) => {

    res.json({
      message: 'Protected profile route',
      user: req.user
    })

  }
)

router.get(
  '/admin',
  authMiddleware,
  adminMiddleware,
  (req, res) => {

    res.json({
      message: 'Welcome Admin'
    })

  }
)

module.exports = router