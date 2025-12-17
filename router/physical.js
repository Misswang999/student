// router/physical.js
const express = require('express')
const router = express.Router()
const physicalController = require('../controller/physical')

// 定义接口路径
router.get('/list', physicalController.getPhysicalList)
router.post('/update', physicalController.updatePhysical)

module.exports = router