

import path from 'path';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import { ProtoGrpcType } from '../pb/services';
import customConfig from '../server/config/default';
import { PanelServiceClient } from '../pb/auth/PanelService';
import { AuthServiceClient } from '../pb/auth/AuthService';


const options: protoLoader.Options = {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
};
const PORT = customConfig.port;
const PROTO_FILE = '../proto/services.proto';
const packageDef = protoLoader.loadSync(
  path.resolve(__dirname, PROTO_FILE),
  options
);

const proto = grpc.loadPackageDefinition(
  packageDef
) as unknown as ProtoGrpcType;






export const getClient = async () =>{
  const promise = new Promise((resolve,reject) => 
  {
    const client = new proto.panel.PanelService(
    `0.0.0.0:${PORT}`,
    grpc.credentials.createInsecure()
  );
  
  let resp = null
  const deadline = new Date();
  deadline.setSeconds(deadline.getSeconds() + 5);
  client.waitForReady(deadline, (err) => {
    if (err) {
      resolve(null)
      return;
    }
    resolve(client)
  
  })});

  return await promise as PanelServiceClient
}



export const getClientForAuthService = async () =>{
  const promise = new Promise((resolve,reject) => 
  {
    const client = new proto.auth.AuthService(
    `0.0.0.0:${PORT}`,
    grpc.credentials.createInsecure()
  );
  
  let resp = null
  const deadline = new Date();
  deadline.setSeconds(deadline.getSeconds() + 5);
  client.waitForReady(deadline, (err) => {
    if (err) {
      resolve(null)
      return;
    }
    resolve(client)
  
  })});

  return await promise as AuthServiceClient
}



