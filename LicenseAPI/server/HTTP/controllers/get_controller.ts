import {  Request, Response } from 'express';
import { getClient } from '../../../client/app';


const noToken = {"message":'no_token'}




export const getSoft = async(req:Request,res:Response) =>{
    if(!req.query.token){
        res.send(noToken)
        return
    }
    
    const {limit,page} = req.query
    let lim 
    if(limit === undefined) lim = 5
    else lim = limit
    const grpcClient = await getClient()
    grpcClient.PanelSoft(
        {
            token:String(req.query.token),
            'limit':String(lim),
            "page":String(page)
        }, 
    (err,response) =>{
        if (err) {
            console.log(err)
            res.send({"message":'invalid data'})
            return
        }
        if (response?.answer)
            res.send(JSON.parse(response.answer.array))
     }
    )
}

export const getStats = async(req:Request,res:Response) =>{
    if(!req.query.token){
        res.send(noToken)
        return
    }
    
    const grpcClient = await getClient()
    grpcClient.PanelStats({token:String(req.query.token)}, 
    (err,response) =>{
        if (err) {
            res.send({"message":'invalid data'})
            return
        }
        if(response?.answer){
        res.send(response.answer)
     }
    })
}


export const getKeys = async (req:Request,res:Response) =>{
    if(!req.query.token){
        res.send(noToken)
        return
    }
    const {limit,page} = req.query
    let lim 
    if(limit === undefined) lim = 5
    else lim = limit
    const grpcClient = await getClient()
    grpcClient.PanelKeys( {
        token:String(req.query.token),
        'limit':String(lim),
        "page":String(page)
    }, 
    (err,response) =>{
        if (err) {
            console.log(err)
            res.send({"message":'invalid data'})
            return
        }
        if (response && response.answer)
            {
           res.send(JSON.parse(response.answer?.array))
            }
     }
    )
}



export const getUsers = async (req:Request,res:Response) =>{
    if(!req.query.token){
        res.send(noToken)
        return
    }
    const {limit,page} = req.query
    let lim 
    if(limit === undefined) lim = 5
    else lim = limit


    const grpcClient = await getClient()
    grpcClient.PanelUsers(        {
        token:String(req.query.token),
        'limit':String(lim),
        "page":String(page)
    }, 
    (err,response) =>{
        if (err) {
            console.log(err)
            res.send({"message":'invalid data'})
            return
        }
        if (response?.answer)
            res.send(JSON.parse(response.answer.array))
     }
    )
}