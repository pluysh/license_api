// Original file: proto/rpc_signup_user.proto


export interface SignUpUserInput {
  'login'?: (string);
  'hwid'?: (string);
  'signature'?: (string);
  'key'?: (string);
  'token'?: (string);
}

export interface SignUpUserInput__Output {
  'login': (string);
  'hwid': (string);
  'signature': (string);
  'key': (string);
  'token': (string);
}
