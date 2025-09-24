import bcrypt from 'bcryptjs';
import * as grpc from '@grpc/grpc-js';
import {
  createUser,
  signUser,
  findUniqueUser,
  signPanel,
} from '../services/user.service';
import { SignUpUserInput__Output } from '../../pb/auth/SignUpUserInput';
import { SignInUserInput__Output } from '../../pb/auth/SignInUserInput';
import { SignInUserResponse__Output } from '../../pb/auth/SignInUserResponse';
import { SignUpUserResponse } from '../../pb/auth/SignUpUserResponse';
import { RefreshTokenInput__Output } from '../../pb/auth/RefreshTokenInput';
import { RefreshTokenResponse } from '../../pb/auth/RefreshTokenResponse';
import { signJwt, verifyJwt } from '../utils/jwt';
import customConfig from '../config/default';
import { SignInAdminInput__Output } from '../../pb/panel/SignInAdminInput';
import { SignInAdminResponse } from '../../pb/panel/SignInAdminResponse';
import { panelStatsInput__Output } from '../../pb/panel/panelStatsInput';
import { panelStatsResponse } from '../../pb/panel/panelStatsResponse';


export const registerHandler = async (
  req: grpc.ServerUnaryCall<SignUpUserInput__Output, SignUpUserResponse>,
  res: grpc.sendUnaryData<SignUpUserResponse>
) => {
    const user = await createUser(req.request);
    if(user)
    {

      if(user.message === "Success"){
        res(null,{answer:{status:"OK",message:user.message}})
        return
      }

      res({
        code: grpc.status.ABORTED,
        message: user.message,
      })
      return
    }
    
};

export const loginHandler = async (
  req: grpc.ServerUnaryCall<
    SignInUserInput__Output,
    SignInUserResponse__Output
  >,
  res: grpc.sendUnaryData<SignInUserResponse__Output>
) => {
  const auth = await signUser(req.request);
  if(auth){
    if(auth.message === "Success"){
      res(null,{answer:{status:"OK",message:auth.message}})
      return
    }
    res({
      code: grpc.status.ABORTED,
      message: auth.message,
    })

  }
};

export const loginAdminHandler = async (
  req:grpc.ServerUnaryCall<SignInAdminInput__Output,SignInAdminResponse>,
  res: grpc.sendUnaryData<SignInAdminResponse>
) =>{
  const authPanel = await signPanel(req.request)
  if(authPanel)
    {
      if(authPanel.message == "Error auth"){
        res({
          code: grpc.status.ABORTED,
          message: authPanel.message,
        })
      }
      res(null,{
        answer:{
      status:"OK",
      message:"Success",
      token:authPanel.message
    }
    })
    }
}







export const refreshAccessTokenHandler = async (
  req: grpc.ServerUnaryCall<RefreshTokenInput__Output, RefreshTokenResponse>,
  res: grpc.sendUnaryData<RefreshTokenResponse>
) => {
  try {
    // Get the refresh token from cookie
    const refresh_token = req.request.refresh_token as string;

    const message = 'Could not refresh access token';
    if (!refresh_token) {
      res({
        code: grpc.status.PERMISSION_DENIED,
        message,
      });
    }

    // Validate the Refresh token
    const decoded = verifyJwt<{ sub: string }>(
      refresh_token,
      'refreshTokenPublicKey'
    );

    if (!decoded) {
      res({
        code: grpc.status.PERMISSION_DENIED,
        message,
      });
      return;
    }

    // Check if the user has a valid session
    const session = null;
    if (!session) {
      res({
        code: grpc.status.PERMISSION_DENIED,
        message,
      });
      return;
    }

    // Check if the user exist
    const user = await findUniqueUser({ id: JSON.parse(session).id });

    if (!user) {
      res({
        code: grpc.status.PERMISSION_DENIED,
        message,
      });
    }

    // Sign new access token
    const id = "fakeId"
    const access_token = signJwt({ sub: id }, 'accessTokenPrivateKey', {
      expiresIn: `${customConfig.accessTokenExpiresIn}m`,
    });

    // Send response
    res(null, { access_token, refresh_token });
  } catch (err: any) {
    res({
      code: grpc.status.INTERNAL,
      message: err.message,
    });
  }
};
