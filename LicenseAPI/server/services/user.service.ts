
import { Jwt } from 'jsonwebtoken';
import { SignInUserInput__Output } from '../../pb/auth/SignInUserInput';
import { SignUpUserInput__Output } from '../../pb/auth/SignUpUserInput';
import { SignInAdminInput__Output } from '../../pb/panel/SignInAdminInput';
import customConfig from '../config/default';
import { signJwt } from '../utils/jwt';
import { sql } from '../utils/mysql'
import sha256 from 'sha256';

export const createUser = async (
  {login,hwid,signature,key}:SignUpUserInput__Output) => {

  // const AlreadySign = await sql("SELECT * FROM users WHERE login = ? OR hwid = ?",[login,hwid]).catch(err=>console.log(err)) as any[]
  // if(AlreadySign[0])
  //   return {"message":"this login or hwid already registered"}

  const validSignature = await sql("SELECT * FROM soft WHERE signature = ?",[signature]).catch(err=>console.log(err)) as any[]
  if(!validSignature[0])
    return {"message":"invalid signature"}
  let days = 0
  if ( key.length < 6){
    days = parseInt(key)
  }
  else{

  const validKey = await sql("SELECT * FROM keystore WHERE `key` = ? AND softname = ?",[key,validSignature[0].name]).catch(err=>console.log(err)) as any[]
  if(!validKey[0])
    return {"message":"Invalid key software"}
  
  const deleteKey = await sql("DELETE FROM keystore WHERE id = ?",[validKey[0].id])
  if(!deleteKey)
    return {"message":"Delete key error"}

  days = validKey[0].lifetime
  }
  const addUser = await sql("INSERT INTO users SET license = ADDTIME(NOW(), '"+ days +" 0:00:0.000000')," +" login = ? , signature = ?, `group` = ? , hwid = ?",[login,signature,1,hwid]).catch(err=>console.log(err)) as any[]
  
  
  if(addUser){
    return {"message":"Success"}
  }
}

export const signUser = async({login,hwid,signature}:SignInUserInput__Output) => {
  const dataValid = await sql("SELECT * FROM users WHERE `login` = ? AND `hwid` = ? AND `signature` = ? AND `license` > NOW()",[login,hwid,signature]) as any[]
  if(!dataValid || !dataValid[0]){
    return {"message":"Error auth"}
  }
  return {"message":"Success"}
}


export const signPanel = async({login,password}:SignInAdminInput__Output) => {
  const hashedPwd = sha256(`${password}/${process.env.PASSWORDSALT}`)
  const auth = await sql("SELECT * FROM users WHERE `login` = ? AND `password` = ?",[login,hashedPwd]) as any[]
  if(auth[0]){
    const accessToken = signJwt( { "id":auth[0].id }, 'accessTokenPrivateKey' )
    return {"message":accessToken}
  }
  return {"message":"Error auth"}
}




export const findUniqueUser = (data:Object) => {
  return data
}
export const updateUser = (data:Object) => {
  return data
}


export const signTokens = (data:Object) => {
  const access_token = signJwt({ data:Object}, 'accessTokenPrivateKey', {
    expiresIn: `${customConfig.accessTokenExpiresIn}m`,
  });

  const refresh_token = signJwt({ data:Object }, 'refreshTokenPrivateKey', {
    expiresIn: `${customConfig.refreshTokenExpiresIn}m`,
  });

  return { access_token, refresh_token };
};

