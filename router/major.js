const express = require('express')
const router = express.Router()
const majorController = require('../controller/major')

// 获取学院以及专业列表
router.get('/list', majorController.getMajorList)
// 查询所有专业
router.get('/listAll', majorController.getMajorListAll)
// 修改专业信息
router.post('/update', majorController.updateMajor)
// 添加专业
router.post('/add', majorController.addMajor)
// 根据学院id查询专业
router.get('/listByCollegeId', majorController.getMajorListByCollegeId)
// 删除专业
router.delete('/delete', majorController.deleteMajor)

module.exports = router
