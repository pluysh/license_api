// Original file: proto/rpc_signin_user.proto


export interface SignInUserInput {
  'login'?: (string);
  'hwid'?: (string);
  'signature'?: (string);
}

export interface SignInUserInput__Output {
  'login': (string);
  'hwid': (string);
  'signature': (string);
}
