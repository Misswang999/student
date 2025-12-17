// 疫情管理路由
const express = require('express')
const router = express.Router()
const epidemicController = require('../controller/epidemic')

// 获取学生疫情信息
router.post('/getStudentEpidemic', epidemicController.getStudentEpidemic)
// 初始化学生疫情信息
router.post('/initStudentEpidemic', epidemicController.initStudentEpidemic)
// 更新学生疫情信息
router.post('/updateStudentEpidemic', epidemicController.updateStudentEpidemic)


module.exports = router
