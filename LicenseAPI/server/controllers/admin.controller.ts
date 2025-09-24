import {
    addSoft,
    addKey,
    getStats,
    getSoft,
    editSoft,
    getKeys,
    editKey,
    getUsers,
    editUser
  } from '../services/admin.service';
import * as grpc from '@grpc/grpc-js';
import { addSoftInput__Output } from '../../pb/panel/addSoftInput';
import { addSoftResponse, addSoftResponse__Output } from '../../pb/panel/addSoftResponse';
import { addKeyInput__Output } from '../../pb/panel/addKeyInput';
import { addKeyResponse } from '../../pb/panel/addKeyResponse';
import { verifyJwt } from '../utils/jwt';
import { panelStatsInput__Output } from '../../pb/panel/panelStatsInput';
import { panelStatsResponse, panelStatsResponse__Output } from '../../pb/panel/panelStatsResponse';
import { panelSoftInput__Output } from '../../pb/panel/panelSoftInput';
import { panelSoftResponse } from '../../pb/panel/panelSoftResponse';
import { panelSoftEditInput__Output } from '../../pb/panel/panelSoftEditInput';
import { panelSoftEditResponse } from '../../pb/panel/panelSoftEditResponse';
import { panelKeysInput__Output } from '../../pb/panel/panelKeysInput';
import { panelKeysResponse } from '../../pb/panel/panelKeysResponse';
import { panelKeyEditInput__Output } from '../../pb/panel/panelKeyEditInput';
import { panelKeyEditResponse } from '../../pb/panel/panelKeyEditResponse';
import { panelUsersInput__Output } from '../../pb/panel/panelUsersInput';
import { panelUsersResponse } from '../../pb/panel/panelUsersResponse';
import { panelUserEditResponse } from '../../pb/panel/panelUserEditResponse';
import { panelUserEditInput__Output } from '../../pb/panel/panelUserEditInput';


const dbError = {
    code:grpc.status.ABORTED,
    message:"Database error"
}
const invToken = {
    code:grpc.status.PERMISSION_DENIED,
    message:"Invalid token"
}
const OK = 
    {
        "message":{
            "message":"Succes",
            "status":'OK'
        }
        }




export const addSoftHandler = async (
    req: grpc.ServerUnaryCall<addSoftInput__Output, addSoftResponse>,
    res: grpc.sendUnaryData<addSoftResponse> ) => {

    const data:addSoftInput__Output = req.request
    if(!data.token || !verifyJwt(data.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }

    const results = await addSoft(data)

    if(!results){
        res(dbError)
        return
    }
    res(null,OK)

    }
export const addKeyHandler = async (
    req: grpc.ServerUnaryCall<addKeyInput__Output,addKeyResponse>,
    res: grpc.sendUnaryData<addKeyResponse>) =>{
    if(!req.request.token || !verifyJwt(req.request.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }
    const results = await addKey(req.request)
    if(!results){
        res(dbError)
        return null
    }
    res(null,OK)
}
export const getStatsHandler = async (
    req: grpc.ServerUnaryCall<panelStatsInput__Output,panelStatsResponse>,
    res: grpc.sendUnaryData<panelStatsResponse>
  ) => {
    const data = req.request as panelStatsInput__Output
    if(!data.token || !verifyJwt(data.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }

    const gottedData = await getStats() 
    if(gottedData){
        res(null,{
            answer:gottedData
        })
        return
    }
    res(dbError)
  }
  

export const getSoftHandler = async (
    req: grpc.ServerUnaryCall<panelSoftInput__Output,panelSoftResponse>,
    res: grpc.sendUnaryData<panelSoftResponse>

  ) =>{
    const data:panelSoftInput__Output = req.request
    if(!data.token || !verifyJwt(data.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }
    const soft = await getSoft(data.limit,data.page)
    if(soft){
        res(null,{answer:{"array":soft}})
        return
    }
    res(dbError)

  }

export const softEditHandler = async (
    req: grpc.ServerUnaryCall<panelSoftEditInput__Output,panelSoftResponse>,
    res: grpc.sendUnaryData<panelSoftEditResponse>
  ) =>{
    const data:panelSoftEditInput__Output = req.request
    if(!data.token || !verifyJwt(data.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }
    const soft = await editSoft(data)
    if(soft && soft.message == "Success"){
        res(null,OK)
        return
    }
    res(dbError)
  }
export const getKeysHandler = async (
    req: grpc.ServerUnaryCall<panelKeysInput__Output,panelKeysResponse>,
    res: grpc.sendUnaryData<panelKeysResponse>
) =>{
    const data:panelKeysInput__Output = req.request
    if(!data.token || !verifyJwt(data.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }
    const keys = await getKeys(data.limit,data.page)
    if(keys){
        res(null,{"answer":{"array":JSON.stringify(keys)}})
        return
    }
    res(dbError)
    
}
export const keyEditHandler = async (
    req: grpc.ServerUnaryCall<panelKeyEditInput__Output,panelSoftEditResponse>,
    res: grpc.sendUnaryData<panelKeyEditResponse>
) => {
    const data:panelKeyEditInput__Output = req.request
    if(!data.token || !verifyJwt(data.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }
    const keyEdit = await editKey(data)
    if(keyEdit && keyEdit.message == "Success"){
        res(null,OK)
        return
    }
    res(dbError)

}

export const getUsersHandler = async (
    req: grpc.ServerUnaryCall<panelUsersInput__Output,panelUsersResponse>,
    res: grpc.sendUnaryData<panelUsersResponse>
) =>{
    const data:panelUsersInput__Output = req.request
    if(!data.token || !verifyJwt(data.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }
    const users = await getUsers(data.limit,data.page)
    if(users){
        res(null,{"answer":{"array":JSON.stringify(users)}})
        return
    }
    res(dbError)
}

export const userEditHandler = async (
    req: grpc.ServerUnaryCall<panelUserEditInput__Output,panelUserEditResponse>,
    res: grpc.sendUnaryData<panelUserEditResponse>
) =>{
    const data:panelUserEditInput__Output = req.request
    if(!data.token || !verifyJwt(data.token,"accessTokenPublicKey")){
        res(invToken)
        return
    }
    const users = await editUser(data)
    if(users){
        res(null,OK)
        return
    }
    res(dbError) 
}