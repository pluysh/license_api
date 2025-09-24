import {  Request, Response } from 'express';
import { getClient } from '../../../client/app';
import { addKeyInput__Output } from '../../../pb/panel/addKeyInput';


const noToken = {"message":'no_token'}



export const addSoft = async(req:Request,res:Response) =>{
    if(!req.query.token){
        res.send(noToken)
        return
    }
    const data = req.body
    const grpcClient = await getClient()
    const {deadlines,name } = data

    grpcClient.addSoft(
    {
        "name":name,
        'deadlines':String(deadlines),
        "token":String(req.query.token),
        
    }, (err,response) =>{
        if (err) {
            res.send({"message":err.message})
        }
        res.send(response?.message)
    })
}
export const addKeys = async(req:Request,res:Response) =>{
    if(!req.query.token){
        res.send(noToken)
        return
    }
    const data: addKeyInput__Output = req.body
    const grpcClient = await getClient()
    const {softName,deadline,amount} = data

    grpcClient.addKey(
    {
        "softName":softName,
        'deadline':String(deadline),
        "amount":String(amount),
        "token":String(req.query.token),
        
    }, (err,response) =>{
        if (err) {
            res.send({"message":err.message})
        }
        res.send(response?.message)
    })
}