// controller/physical.js
const db = require('../model/database')
const sqlQuery = require('../model/query')

// 1. 获取所有学生的身体素质列表
exports.getPhysicalList = async (req, res) => {
  // 使用 LEFT JOIN 关联学生表(student)，这样即使没录入身体素质的学生也能显示姓名
  const sql = `
    SELECT
      s.id as student_id, s.name, s.sex,
      p.id as physical_id, p.height, p.weight, p.blood_pressure, p.genetic_disease
    FROM student s
    LEFT JOIN physical p ON s.id = p.student_id
    WHERE s.is_delete = 0
  `
  try {
    let result = await sqlQuery(sql, null, db)
    res.send({
      code: 20000,
      data: result
    })
  } catch (err) {
    res.send({ code: 500, msg: '服务器错误' })
  }
}

// 2. 添加或更新身体素质数据
exports.updatePhysical = async (req, res) => {
  const { student_id, height, weight, blood_pressure, genetic_disease } = req.body

  // 先查询该学生是否已经有记录
  const checkSql = `SELECT * FROM physical WHERE student_id = ?`
  let existing = await sqlQuery(checkSql, [student_id], db)

  if (existing.length > 0) {
    // 如果已有记录，则更新
    const updateSql = `UPDATE physical SET height=?, weight=?, blood_pressure=?, genetic_disease=? WHERE student_id=?`
    await sqlQuery(updateSql, [height, weight, blood_pressure, genetic_disease, student_id], db)
  } else {
    // 如果没有记录，则新增
    const insertSql = `INSERT INTO physical (student_id, height, weight, blood_pressure, genetic_disease) VALUES (?, ?, ?, ?, ?)`
    await sqlQuery(insertSql, [student_id, height, weight, blood_pressure, genetic_disease], db)
  }

  res.send({
    code: 20000,
    msg: '保存成功'
  })
}