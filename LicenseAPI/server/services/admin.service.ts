
import { sql, successInsert} from '../utils/mysql'

import { addSoftInput__Output } from '../../pb/panel/addSoftInput';
import {v4 as uuidv4} from 'uuid';
import { addKeyInput__Output } from '../../pb/panel/addKeyInput';
import { panelSoftEditInput__Output } from '../../pb/panel/panelSoftEditInput';
import { panelKeyEditInput__Output } from '../../pb/panel/panelKeyEditInput';
import { panelUserEditInput__Output } from '../../pb/panel/panelUserEditInput';

import sha256 from 'sha256';

const success = {"message":"Success"}





export const addSoft = async ( data: addSoftInput__Output) => {
    interface addedSoft extends successInsert {
      "signature":(string)
    }
    
    const {deadlines,name} = data


    const deadlinesStringifyArray = `${'['}${deadlines}${']'}`
    const signature = uuidv4()
    const props: string[] = [
      name,
      signature,
      deadlinesStringifyArray,
    ] 
    const results = await sql(
      "INSERT INTO soft SET name = ?, signature = ?, deadlines = ?", 
      props).catch(err=>{
      console.log(err)
      })
    if(!results) return null

    return {...results, "signature":signature} as addedSoft
  }


export const addKey = async (data: addKeyInput__Output) =>  {

    const { softName , deadline, amount} = data
    const IntAmount = parseInt(amount)
    console.log(data)
    let finalQuery = 'INSERT INTO keystore( `softname` , `key` , `lifetime` ) VALUES'
    for(let number = 0  ; number < IntAmount ; number++){
      const KEY = uuidv4()
      finalQuery += ` ("${softName}","${KEY}","${deadline}"), `
    }
    finalQuery = finalQuery.slice(0, -2)
    console.log(finalQuery)
    const results = await sql(finalQuery).catch(err=>{
      console.log(err)
      })
    

    if(!results) return null
    
    return results as successInsert
    
  }

export const getStats = async() =>{
    const getUsers = await sql("SELECT count(*) AS value FROM users").catch(err=>console.log(err)) as any[]
    const getActiveLicenses = await sql("SELECT count(*) AS value FROM users WHERE license > NOW()").catch(err=>console.log(err)) as any[]
    const allSoft = await sql("SELECT count(*) AS value FROM soft" ).catch(err=>console.log(err)) as any[]

    // const softInf = await getPoInfo()


    return {
      users:parseInt(getUsers[0].value),
      activeLicences:parseInt(getActiveLicenses[0].value),
      soft: parseInt(allSoft[0].value),
      // softInfo:JSON.stringify(softInf)
    }

  }

export const getSoft = async(limit:string,page:string) =>{
    const softInf = await getPoInfo(true,limit,page)
    return JSON.stringify(softInf)
  }




export const editSoft = async ({id,method}:panelSoftEditInput__Output) => {
    enum MethodTypes{
      delete,
      newSignature,
      block
    }
    const checkId = await sql("SELECT `lock` FROM soft WHERE id = ?",[id]).catch(err=> console.log(err)) as any[]
    if(!checkId){
      return {"message":"id undefined"}
    }

    if(method == MethodTypes.delete) {
      const deleteSoft = await sql("DELETE FROM soft WHERE id = ?",[id])
      if(deleteSoft) return success
    }

    else if(method == MethodTypes.newSignature){
      const newSignature = await sql("UPDATE soft SET signature = ? WHERE id = ?",[uuidv4(),id]).catch(err=>console.log(err)) 
      if(newSignature) return success
    }

    else if(method == MethodTypes.block){
      let lock
      if(checkId[0].lock) 
        lock = 0
      else
        lock = 1
      const blockSoft = await sql("UPDATE soft SET `lock` = ? WHERE id = ?",[lock,id]).catch(err=>console.log(err)) 
      if(blockSoft) return success
    }



  }

export const getKeys = async(limit:string,page:string) =>{
  const keys = await sql("SELECT `id`,`softname`,`key`,`lifetime` FROM keystore LIMIT "+ limit + " OFFSET " + get_offset_value(parseInt(page),parseInt(limit))).catch(err => console.log(err)) as any []
  const data = [...keys]
  return data
}
export const editKey = async({id,method,newData}:panelKeyEditInput__Output) =>{
  enum MethodTypes{
    delete,
    edit,
    regen
  }

  const checkId = await sql("SELECT id FROM keystore WHERE id = ?",[id]).catch(err=> console.log(err)) as any[]
  if(!checkId){
    return {"message":"id undefined"}
  }

  if(method == MethodTypes.delete) {
      const deleteKey = await sql("DELETE FROM keystore WHERE id = ?",[id])
      if(deleteKey) return success
    }
  else if(method == MethodTypes.edit){
      if(!newData.length){
        return {"message": "invalid input data for edit" }
      }
      
      let parsedData = JSON.parse(newData)
      let sqlReq 
      
      if(parsedData.lifetime && !parsedData.softname){
        sqlReq = await sql("UPDATE keystore SET lifetime = ? WHERE id = ?",[parsedData.lifetime,id]).catch(err=>console.log(err)) 
      }
      else if (parsedData.softname && !parsedData.lifetime){
        sqlReq = await sql("UPDATE keystore SET softname = ? WHERE id = ?",[parsedData.softname,id]).catch(err=>console.log(err)) 
      }
      else if (parsedData.lifetime && parsedData.softname)
        sqlReq = await sql("UPDATE keystore SET lifetime = ?, softname = ? WHERE id = ?",[parsedData.lifetime, parsedData.softname,id]).catch(err=>console.log(err)) 


      if(sqlReq) return success
    }
  else if (method == MethodTypes.regen){
    const refresh = await sql("UPDATE keystore SET `key` = ? WHERE id = ?",[uuidv4(), id]).catch(err=>console.log(err)) 
    return success
  }


}

export const getUsers = async (limit: string, page: string) => {


  const users = await sql("SELECT `id`,`login`,`hwid`,`signature`,`group`,`license` FROM users LIMIT " + limit + " OFFSET " + String(get_offset_value(parseInt(page),parseInt(limit)))).catch(err=>console.log(err)) as any[]
  if(users && users[0])
    return users
}

export const editUser = async({id,method,newData}:panelUserEditInput__Output) =>{

  enum MethodTypes{
    delete,
    edit,
    addTime
  }
  const checkId = await sql("SELECT id,license FROM users WHERE id = ?",[id]).catch(err=> console.log(err)) as any[]
  if(!checkId){
    return {"message":"invalid id"}
  }


  if(method == MethodTypes.delete){
    const sqlReq = await sql("DELETE FROM users WHERE id = ?",[id])
   if(sqlReq) return success
  }
  else if (method == MethodTypes.edit){
    const sqlTxt = "UPDATE users SET"
    const sqlArr = []
    const parsedData = JSON.parse(newData)
    if(!Object.keys(parsedData).length){
      return Error
    }
    if(parsedData.group === '2' || parsedData.group === '3'){
      const licenseUp = await sql("UPDATE users SET license = ADDTIME(NOW(),'999 0:00:0.000000') WHERE id = ?",[id])
    }
    if(parsedData.password){
      parsedData.password = sha256( `${parsedData.password}/${process.env.PASSWORDSALT}`)
    }
    const inSql = ObjToSqlUpdate(parsedData,id)
    const update = await sql(inSql.txt,inSql.arr).catch(err=>console.log(err))
    if(update) return success
    
  }
  else if(method == MethodTypes.addTime){
    const parsedData = JSON.parse(newData) 
    let txtToAdd = '`license`'
    if(checkId[0] && checkId[0].license)
      {
        if( Date.parse(checkId[0].license) < Date.now() )
          txtToAdd = 'NOW()'
      }
    
    const add = await sql("UPDATE users SET `license` = ADDTIME("+txtToAdd+", '"+ parsedData.days +" 0:00:0.000000') WHERE id = ?",[id]).catch(err => console.log(err))
    if(add){
      return success
    }
  }
  return Error
}


  const getPoInfo = async (signature: boolean = false,limit: string, page: string) =>{

    const PO = await sql(`SELECT id,name,signature FROM soft LIMIT ${limit} OFFSET ${get_offset_value(parseInt(page),parseInt(limit))}`).catch(err=>console.log(err)) as any[]
    const PoInfo = []
    for(const index in PO){
      const currentPo = PO[index]
      const getPoUsers = await sql("SELECT count(*) AS allUsers, count(license>NOW()) AS activeUsers FROM users WHERE signature = ? ",[currentPo.signature]).catch(err=>console.log(err)) as any[]
      if(!signature)
        PoInfo.push({"softName":currentPo.name,...getPoUsers[0]})
      else 
        PoInfo.push({"id":currentPo.id,"softName":currentPo.name,"signature":currentPo.signature,...getPoUsers[0]})

  }
  return PoInfo
}


const ObjToSqlUpdate = (obj:any,id:any) =>{
  let sqlTxt = "UPDATE users SET"
  const sqlArr = []
  for(const i in obj){
    const value = obj[i]
    sqlTxt += " `"+ i + "` = ?,"
    sqlArr.push(value)
  }
  sqlTxt = sqlTxt.slice(0, -1)
  sqlTxt += " WHERE id = ?"
  sqlArr.push(id)
  return {"txt":sqlTxt,"arr":sqlArr}
}



const get_offset_value  = (page:number,limit:number) =>{
  page = page || 1
  let offset_value
  if(page < 2) offset_value = 0
  else offset_value = (page - 1) * limit
  return offset_value
}