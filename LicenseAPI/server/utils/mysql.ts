const mysqlssh = require('mysql-ssh');

export interface successInsert  {
    
        fieldCount: number,
        affectedRows: number,
        insertId: number,
        info: string,
        serverStatus: number,
        warningStatus: number

}

// !!! this slow way to connect to mysql is only for testing from localhost
export const sql = async (query:String, data: any[] = []) => {
    console.log(query)
    const connection = await mysqlssh.connect(
       {
           host: process.env.SERVERIP,
           user: 'root',
           password: process.env.SQLPWD
       },
       {
           host: '127.0.0.1',
           user: 'root',
           password: process.env.SQLPWD2,
           database: process.env.DBNAME
       }
   )
    
   return new Promise((resolve, reject) => connection.query(query,data, function (err:Error, results:Object, fields:Object) {
    if (err) throw err
    if (err) return reject(err)
    resolve(results)
       console.log(results)
    mysqlssh.close()
    
   }))
   }

