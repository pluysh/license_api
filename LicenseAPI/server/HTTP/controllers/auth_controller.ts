import {  Request, Response } from 'express';
import { getClient, getClientForAuthService } from '../../../client/app';
import { SignUpUserInput__Output } from '../../../pb/auth/SignUpUserInput';

const noToken = {"message":'no_token'}

export const signUp = async (req:Request,res:Response) =>{

    const data:SignUpUserInput__Output = req.body
    const grpcClient = await getClientForAuthService()
    const {login,hwid,signature,key} = data

    grpcClient.signUpUser(
    {
        "login": login,
        "hwid":hwid,
        "signature":signature,
        "key":key,
        
    }, (err,response) =>{
        if (err) {
            res.send({"message":err.message})
        }
        res.send(response?.answer)
    })
}
export const signIn = async (req:Request,res:Response) =>{

    const data = req.body
    const grpcClient = await getClientForAuthService()
    const {login,hwid,signature} = data

    grpcClient.signInUser(
    {
        "login": login,
        "hwid":hwid,
        "signature":signature,
        
    }, (err,response) =>{
        if (err) {
            res.send({"message":err.message})
        }
        res.send(response?.answer)
    })
}
export const signInAdmin = async (req:Request,res:Response) =>{

    const data = req.body
    const grpcClient = await getClientForAuthService()
    const {login,password} = data

    grpcClient.signInAdmin(
    {
        "login": login,
        "password":password
        
    }, (err,response) =>{
        if (err) {
            res.send({"message":err.message})
        }
        res.send(response?.answer)
    })
}