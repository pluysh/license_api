import path from 'path';
import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import { ProtoGrpcType } from '../pb/services';
import { AuthServiceHandlers } from '../pb/auth/AuthService';
import {
  loginHandler,
  refreshAccessTokenHandler,
  registerHandler,
  loginAdminHandler,
} from './controllers/auth.controller';
import {
  addSoftHandler,
  addKeyHandler,
  getStatsHandler,
  getSoftHandler,
  softEditHandler,
  getKeysHandler,
  keyEditHandler,
  getUsersHandler,
  userEditHandler

} from './controllers/admin.controller';
import customConfig from './config/default';
import { getMeHandler } from './controllers/user.controller';
import { PanelServiceHandlers } from '../pb/auth/PanelService';

//HTTP
import express, { Express, Request, Response , Application } from 'express';
const app = express()
import { router} from './HTTP/routes'
app.use(router)
app.listen(3001, () => {
  console.log('API started on port 3001');
});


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

const authPackage = proto.auth;
const panelPackage = proto.panel

const server = new grpc.Server();


server.addService(authPackage.AuthService.service, {
  SignUpUser: (req  , res) => registerHandler(req, res),
  SignInUser: (req, res) => loginHandler(req, res),
  SignInAdmin: (req,res) => loginAdminHandler(req,res),
  RefreshToken: (req, res) => refreshAccessTokenHandler(req, res),
  GetMe: (req, res) => getMeHandler(req, res),
} as AuthServiceHandlers);

server.addService(panelPackage.PanelService.service, {
  AddSoft: (req, res) => addSoftHandler(req,res),
  AddKey: (req, res) => addKeyHandler(req,res),
  PanelStats: (req,res) => getStatsHandler(req,res),
  PanelSoft: (req,res) => getSoftHandler(req,res),
  PanelSoftEdit: (req,res) => softEditHandler(req,res),
  PanelKeys: (req,res) => getKeysHandler(req,res),
  PanelEditKey: (req,res) => keyEditHandler(req,res),
  PanelUsers: (req,res) => getUsersHandler(req,res),
  PanelEditUser: (req,res) => userEditHandler(req,res)

} as PanelServiceHandlers);



server.bindAsync(
  `0.0.0.0:${PORT}`,
  grpc.ServerCredentials.createInsecure(),
  (err, port) => {
    if (err) {
      console.error(err);
      return;
    }
    server.start();
    console.log(`🚀 Server listening on ${port}`);
  }
);


export {grpc}