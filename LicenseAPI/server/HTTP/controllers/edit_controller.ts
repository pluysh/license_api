import {  Request, Response } from 'express';
import { getClient } from '../../../client/app';



const noToken = {"message":'no_token'}





export const editSoft = async (req:Request,res:Response) =>{
    if(!req.query.token){
        res.send(noToken)
        return
    }
    let meth = getMethodId(req.method)
    
    const grpcClient = await getClient()
    grpcClient.PanelSoftEdit({token:String(req.query.token),id:req.params.id,method:meth}, 
    (err,response) =>{
        if (err) {
            console.log(err)
            res.send({"message":'invalid data'})
            return
        }
        if (response)
            res.send(response)
     }
    )
}


export const editKey = async(req:Request,res:Response) => {
    if(!req.query.token){
        res.send(noToken)
        return
    }
    const {softname,lifetime} = req.query


    let meth = getMethodId(req.method)
    if(meth == 1 && !softname && !lifetime){
        res.send({"message":'no data to change'})
        return
    }
    const toGrpcData = {
        token:String(req.query.token),
        id:req.params.id,
        method:meth,
        newData:""
    } as {"token":string,"id":any,"method":number,"newData":string}
    const newData = {} as {"softname":string, "lifetime":any}

    if(softname) newData.softname = String(softname)
    if(lifetime) newData.lifetime = lifetime
    if(Object.keys(newData).length)
        toGrpcData.newData = JSON.stringify(newData)
    const grpcClient = await getClient()
    grpcClient.PanelEditKey(toGrpcData, 
    (err,response) =>{
        if (err) {
            console.log(err)
            res.send({"message":'invalid data'})
            return
        }
        if (response)
            res.send(response)
     }
    )

}




export const editUser = async (req:Request,res:Response) =>{
    if(!req.query.token){
        res.send(noToken)
        return
    }
    const {group,lock,hwid,signature,password,days} = req.query


    let meth = getMethodId(req.method)
    if(meth == 1 
        && group === undefined 
        && lock === undefined 
        && hwid === undefined
        && signature === undefined
        && password === undefined
        ){
        res.send({"message":'no data to change'})
        return
    }
    if(meth == 2 && days === undefined){
        res.send({"message":'no data to change'})
        return 
    }


    const toGrpcData = {
        token:String(req.query.token),
        id:req.params.id,
        method:meth,
        newData:""
    } as {
    "token":string,
    "id":any,
    "method":number,
    "newData":string
    }


    const newData = {}  as { 
        "group":String,
        "lock":String,
        "hwid":String,
        "signature":String,
        "password":String,
        "days":String
}
    if(group !== undefined) newData.group  = String(group)
    if(lock !== undefined) newData.lock = String(lock)
    if(hwid !== undefined) newData.hwid = String(hwid)
    if(signature !== undefined) newData.signature = String(signature)
    if(password !== undefined) newData.password = String(password)
    if(days !== undefined) newData.days = String(days)

    if(Object.keys(newData).length)
        toGrpcData.newData = JSON.stringify(newData)

    const grpcClient = await getClient()
    grpcClient.PanelEditUser(toGrpcData, 
    (err,response) =>{
        if (err) {
            console.log(err)
            res.send({"message":'invalid data'})
            return
        }
        if (response)
            res.send(response)
     }
    )
}



const getMethodId = (method: string) =>{
    let meth
    if(method == "DELETE") meth = 0
    else if(method == "PUT") meth = 1
    else if(method == "POST") meth = 2
    return meth
}



