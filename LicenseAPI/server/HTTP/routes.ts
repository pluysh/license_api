import express, { Express, Request, Response , Application } from 'express';
import cors = require("cors")
import bodyParser = require("body-parser");

import { 
    editSoft, 
    editKey,
    editUser,
} from "./controllers/edit_controller"

import {
    getSoft, 
    getStats,
    getKeys,
    getUsers,
} from "./controllers/get_controller"

import {
    addKeys, 
    addSoft,
} from "./controllers/add_controller"
import {
    signUp,
    signIn,
    signInAdmin
} from "./controllers/auth_controller"


const router = express.Router()
router.use(cors())
router.use(bodyParser.json({limit: '200mb'}))
router.use(bodyParser.urlencoded({limit: '200mb', extended: true}));




//auth
router.post('/signup',signUp)
router.post('/signin',signIn)
router.post('/admin/signin',signInAdmin)

//addData
router.post('/admin/key',addKeys)
router.post('/admin/app',addSoft)

//getData
router.get('/admin/stats',getStats)
router.get('/admin/apps', getSoft)
router.get('/admin/keystore',getKeys)
router.get('/admin/users',getUsers)

//editSoft
router.delete('/admin/apps/:id',editSoft)
router.put('/admin/apps/:id',editSoft)
router.post('/admin/apps/:id',editSoft)


//editKey
router.delete('/admin/keystore/:id',editKey)
router.put('/admin/keystore/:id',editKey)
router.post('/admin/keystore/:id',editKey)

//editUser
router.delete('/admin/users/:id',editUser)
router.put('/admin/users/:id',editUser)
router.post('/admin/users/:id',editUser)




export { router }