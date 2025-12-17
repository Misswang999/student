const express = require('express')
// 日志输出
const morgan = require('morgan')
const cors = require('cors')
const errorHandler = require('./middleware/error-handler')
const { jwtSecretKey } = require("./config/config")
const { sqlSearch } = require('./middleware/sqlSearch')
const expressJWT = require('express-jwt')
const expressIp = require('express-ip')
const app = express()
app.use(cors())
app.use(expressIp().getIpInfoMiddleware)

// 路由
const physicalRouter = require('./router/physical')
const adminRouter = require('./router/admin')
const studentRouter = require('./router/student')
const classRouter = require('./router/class')
const teacherRouter = require('./router/teacher')
const courseRouter = require('./router/course')
const epidemicRouter = require('./router/epidemic')
const collegeRouter = require('./router/college')
const majorRouter = require('./router/major')

//app.use(cors())
app.use(morgan('dev'))
app.use(express.json())
app.use(express.urlencoded({ extended: false }))
app.use('/uploads', express.static('./public/upload'))

// 配置解析token的中间件
app.use(expressJWT({
  secret: jwtSecretKey,
}).unless({ path: [/^\/api\/admin/, /^\/api\/student\/upload\//, /^\/api\/student\/importExcel/] }))

// 全局响应方法 数据库的模糊查询和范围查询
app.use(sqlSearch())

// 路由
app.use('/api/physical', physicalRouter)
app.use('/api/admin', adminRouter)
app.use('/api/student', studentRouter)
app.use('/api/class', classRouter)
app.use('/api/teacher', teacherRouter)
app.use('/api/course', courseRouter)
app.use('/api/epidemic', epidemicRouter)
app.use('/api/major', majorRouter)
app.use('/api/college', collegeRouter)

// 错误处理中间件
app.use(errorHandler())

app.listen(8080,'0.0.0.0', () => {
  console.log(`Server running on http://localhost:8080`)
})
