// Original file: proto/PanelService.proto

import type * as grpc from '@grpc/grpc-js'
import type { MethodDefinition } from '@grpc/proto-loader'
import type { addKeyInput as _panel_addKeyInput, addKeyInput__Output as _panel_addKeyInput__Output } from '../panel/addKeyInput';
import type { addKeyResponse as _panel_addKeyResponse, addKeyResponse__Output as _panel_addKeyResponse__Output } from '../panel/addKeyResponse';
import type { addSoftInput as _panel_addSoftInput, addSoftInput__Output as _panel_addSoftInput__Output } from '../panel/addSoftInput';
import type { addSoftResponse as _panel_addSoftResponse, addSoftResponse__Output as _panel_addSoftResponse__Output } from '../panel/addSoftResponse';
import type { panelKeyEditInput as _panel_panelKeyEditInput, panelKeyEditInput__Output as _panel_panelKeyEditInput__Output } from '../panel/panelKeyEditInput';
import type { panelKeyEditResponse as _panel_panelKeyEditResponse, panelKeyEditResponse__Output as _panel_panelKeyEditResponse__Output } from '../panel/panelKeyEditResponse';
import type { panelKeysInput as _panel_panelKeysInput, panelKeysInput__Output as _panel_panelKeysInput__Output } from '../panel/panelKeysInput';
import type { panelKeysResponse as _panel_panelKeysResponse, panelKeysResponse__Output as _panel_panelKeysResponse__Output } from '../panel/panelKeysResponse';
import type { panelSoftEditInput as _panel_panelSoftEditInput, panelSoftEditInput__Output as _panel_panelSoftEditInput__Output } from '../panel/panelSoftEditInput';
import type { panelSoftEditResponse as _panel_panelSoftEditResponse, panelSoftEditResponse__Output as _panel_panelSoftEditResponse__Output } from '../panel/panelSoftEditResponse';
import type { panelSoftInput as _panel_panelSoftInput, panelSoftInput__Output as _panel_panelSoftInput__Output } from '../panel/panelSoftInput';
import type { panelSoftResponse as _panel_panelSoftResponse, panelSoftResponse__Output as _panel_panelSoftResponse__Output } from '../panel/panelSoftResponse';
import type { panelStatsInput as _panel_panelStatsInput, panelStatsInput__Output as _panel_panelStatsInput__Output } from '../panel/panelStatsInput';
import type { panelStatsResponse as _panel_panelStatsResponse, panelStatsResponse__Output as _panel_panelStatsResponse__Output } from '../panel/panelStatsResponse';
import type { panelUserEditInput as _panel_panelUserEditInput, panelUserEditInput__Output as _panel_panelUserEditInput__Output } from '../panel/panelUserEditInput';
import type { panelUserEditResponse as _panel_panelUserEditResponse, panelUserEditResponse__Output as _panel_panelUserEditResponse__Output } from '../panel/panelUserEditResponse';
import type { panelUsersInput as _panel_panelUsersInput, panelUsersInput__Output as _panel_panelUsersInput__Output } from '../panel/panelUsersInput';
import type { panelUsersResponse as _panel_panelUsersResponse, panelUsersResponse__Output as _panel_panelUsersResponse__Output } from '../panel/panelUsersResponse';

export interface PanelServiceClient extends grpc.Client {
  AddKey(argument: _panel_addKeyInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_addKeyResponse__Output>): grpc.ClientUnaryCall;
  AddKey(argument: _panel_addKeyInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_addKeyResponse__Output>): grpc.ClientUnaryCall;
  AddKey(argument: _panel_addKeyInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_addKeyResponse__Output>): grpc.ClientUnaryCall;
  AddKey(argument: _panel_addKeyInput, callback: grpc.requestCallback<_panel_addKeyResponse__Output>): grpc.ClientUnaryCall;
  addKey(argument: _panel_addKeyInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_addKeyResponse__Output>): grpc.ClientUnaryCall;
  addKey(argument: _panel_addKeyInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_addKeyResponse__Output>): grpc.ClientUnaryCall;
  addKey(argument: _panel_addKeyInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_addKeyResponse__Output>): grpc.ClientUnaryCall;
  addKey(argument: _panel_addKeyInput, callback: grpc.requestCallback<_panel_addKeyResponse__Output>): grpc.ClientUnaryCall;
  
  AddSoft(argument: _panel_addSoftInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_addSoftResponse__Output>): grpc.ClientUnaryCall;
  AddSoft(argument: _panel_addSoftInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_addSoftResponse__Output>): grpc.ClientUnaryCall;
  AddSoft(argument: _panel_addSoftInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_addSoftResponse__Output>): grpc.ClientUnaryCall;
  AddSoft(argument: _panel_addSoftInput, callback: grpc.requestCallback<_panel_addSoftResponse__Output>): grpc.ClientUnaryCall;
  addSoft(argument: _panel_addSoftInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_addSoftResponse__Output>): grpc.ClientUnaryCall;
  addSoft(argument: _panel_addSoftInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_addSoftResponse__Output>): grpc.ClientUnaryCall;
  addSoft(argument: _panel_addSoftInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_addSoftResponse__Output>): grpc.ClientUnaryCall;
  addSoft(argument: _panel_addSoftInput, callback: grpc.requestCallback<_panel_addSoftResponse__Output>): grpc.ClientUnaryCall;
  
  PanelEditKey(argument: _panel_panelKeyEditInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelKeyEditResponse__Output>): grpc.ClientUnaryCall;
  PanelEditKey(argument: _panel_panelKeyEditInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelKeyEditResponse__Output>): grpc.ClientUnaryCall;
  PanelEditKey(argument: _panel_panelKeyEditInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelKeyEditResponse__Output>): grpc.ClientUnaryCall;
  PanelEditKey(argument: _panel_panelKeyEditInput, callback: grpc.requestCallback<_panel_panelKeyEditResponse__Output>): grpc.ClientUnaryCall;
  panelEditKey(argument: _panel_panelKeyEditInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelKeyEditResponse__Output>): grpc.ClientUnaryCall;
  panelEditKey(argument: _panel_panelKeyEditInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelKeyEditResponse__Output>): grpc.ClientUnaryCall;
  panelEditKey(argument: _panel_panelKeyEditInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelKeyEditResponse__Output>): grpc.ClientUnaryCall;
  panelEditKey(argument: _panel_panelKeyEditInput, callback: grpc.requestCallback<_panel_panelKeyEditResponse__Output>): grpc.ClientUnaryCall;
  
  PanelEditUser(argument: _panel_panelUserEditInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelUserEditResponse__Output>): grpc.ClientUnaryCall;
  PanelEditUser(argument: _panel_panelUserEditInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelUserEditResponse__Output>): grpc.ClientUnaryCall;
  PanelEditUser(argument: _panel_panelUserEditInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelUserEditResponse__Output>): grpc.ClientUnaryCall;
  PanelEditUser(argument: _panel_panelUserEditInput, callback: grpc.requestCallback<_panel_panelUserEditResponse__Output>): grpc.ClientUnaryCall;
  panelEditUser(argument: _panel_panelUserEditInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelUserEditResponse__Output>): grpc.ClientUnaryCall;
  panelEditUser(argument: _panel_panelUserEditInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelUserEditResponse__Output>): grpc.ClientUnaryCall;
  panelEditUser(argument: _panel_panelUserEditInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelUserEditResponse__Output>): grpc.ClientUnaryCall;
  panelEditUser(argument: _panel_panelUserEditInput, callback: grpc.requestCallback<_panel_panelUserEditResponse__Output>): grpc.ClientUnaryCall;
  
  PanelKeys(argument: _panel_panelKeysInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelKeysResponse__Output>): grpc.ClientUnaryCall;
  PanelKeys(argument: _panel_panelKeysInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelKeysResponse__Output>): grpc.ClientUnaryCall;
  PanelKeys(argument: _panel_panelKeysInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelKeysResponse__Output>): grpc.ClientUnaryCall;
  PanelKeys(argument: _panel_panelKeysInput, callback: grpc.requestCallback<_panel_panelKeysResponse__Output>): grpc.ClientUnaryCall;
  panelKeys(argument: _panel_panelKeysInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelKeysResponse__Output>): grpc.ClientUnaryCall;
  panelKeys(argument: _panel_panelKeysInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelKeysResponse__Output>): grpc.ClientUnaryCall;
  panelKeys(argument: _panel_panelKeysInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelKeysResponse__Output>): grpc.ClientUnaryCall;
  panelKeys(argument: _panel_panelKeysInput, callback: grpc.requestCallback<_panel_panelKeysResponse__Output>): grpc.ClientUnaryCall;
  
  PanelSoft(argument: _panel_panelSoftInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelSoftResponse__Output>): grpc.ClientUnaryCall;
  PanelSoft(argument: _panel_panelSoftInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelSoftResponse__Output>): grpc.ClientUnaryCall;
  PanelSoft(argument: _panel_panelSoftInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelSoftResponse__Output>): grpc.ClientUnaryCall;
  PanelSoft(argument: _panel_panelSoftInput, callback: grpc.requestCallback<_panel_panelSoftResponse__Output>): grpc.ClientUnaryCall;
  panelSoft(argument: _panel_panelSoftInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelSoftResponse__Output>): grpc.ClientUnaryCall;
  panelSoft(argument: _panel_panelSoftInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelSoftResponse__Output>): grpc.ClientUnaryCall;
  panelSoft(argument: _panel_panelSoftInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelSoftResponse__Output>): grpc.ClientUnaryCall;
  panelSoft(argument: _panel_panelSoftInput, callback: grpc.requestCallback<_panel_panelSoftResponse__Output>): grpc.ClientUnaryCall;
  
  PanelSoftEdit(argument: _panel_panelSoftEditInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelSoftEditResponse__Output>): grpc.ClientUnaryCall;
  PanelSoftEdit(argument: _panel_panelSoftEditInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelSoftEditResponse__Output>): grpc.ClientUnaryCall;
  PanelSoftEdit(argument: _panel_panelSoftEditInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelSoftEditResponse__Output>): grpc.ClientUnaryCall;
  PanelSoftEdit(argument: _panel_panelSoftEditInput, callback: grpc.requestCallback<_panel_panelSoftEditResponse__Output>): grpc.ClientUnaryCall;
  panelSoftEdit(argument: _panel_panelSoftEditInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelSoftEditResponse__Output>): grpc.ClientUnaryCall;
  panelSoftEdit(argument: _panel_panelSoftEditInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelSoftEditResponse__Output>): grpc.ClientUnaryCall;
  panelSoftEdit(argument: _panel_panelSoftEditInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelSoftEditResponse__Output>): grpc.ClientUnaryCall;
  panelSoftEdit(argument: _panel_panelSoftEditInput, callback: grpc.requestCallback<_panel_panelSoftEditResponse__Output>): grpc.ClientUnaryCall;
  
  PanelStats(argument: _panel_panelStatsInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelStatsResponse__Output>): grpc.ClientUnaryCall;
  PanelStats(argument: _panel_panelStatsInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelStatsResponse__Output>): grpc.ClientUnaryCall;
  PanelStats(argument: _panel_panelStatsInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelStatsResponse__Output>): grpc.ClientUnaryCall;
  PanelStats(argument: _panel_panelStatsInput, callback: grpc.requestCallback<_panel_panelStatsResponse__Output>): grpc.ClientUnaryCall;
  panelStats(argument: _panel_panelStatsInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelStatsResponse__Output>): grpc.ClientUnaryCall;
  panelStats(argument: _panel_panelStatsInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelStatsResponse__Output>): grpc.ClientUnaryCall;
  panelStats(argument: _panel_panelStatsInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelStatsResponse__Output>): grpc.ClientUnaryCall;
  panelStats(argument: _panel_panelStatsInput, callback: grpc.requestCallback<_panel_panelStatsResponse__Output>): grpc.ClientUnaryCall;
  
  PanelUsers(argument: _panel_panelUsersInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelUsersResponse__Output>): grpc.ClientUnaryCall;
  PanelUsers(argument: _panel_panelUsersInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelUsersResponse__Output>): grpc.ClientUnaryCall;
  PanelUsers(argument: _panel_panelUsersInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelUsersResponse__Output>): grpc.ClientUnaryCall;
  PanelUsers(argument: _panel_panelUsersInput, callback: grpc.requestCallback<_panel_panelUsersResponse__Output>): grpc.ClientUnaryCall;
  panelUsers(argument: _panel_panelUsersInput, metadata: grpc.Metadata, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelUsersResponse__Output>): grpc.ClientUnaryCall;
  panelUsers(argument: _panel_panelUsersInput, metadata: grpc.Metadata, callback: grpc.requestCallback<_panel_panelUsersResponse__Output>): grpc.ClientUnaryCall;
  panelUsers(argument: _panel_panelUsersInput, options: grpc.CallOptions, callback: grpc.requestCallback<_panel_panelUsersResponse__Output>): grpc.ClientUnaryCall;
  panelUsers(argument: _panel_panelUsersInput, callback: grpc.requestCallback<_panel_panelUsersResponse__Output>): grpc.ClientUnaryCall;
  
}

export interface PanelServiceHandlers extends grpc.UntypedServiceImplementation {
  AddKey: grpc.handleUnaryCall<_panel_addKeyInput__Output, _panel_addKeyResponse>;
  
  AddSoft: grpc.handleUnaryCall<_panel_addSoftInput__Output, _panel_addSoftResponse>;
  
  PanelEditKey: grpc.handleUnaryCall<_panel_panelKeyEditInput__Output, _panel_panelKeyEditResponse>;
  
  PanelEditUser: grpc.handleUnaryCall<_panel_panelUserEditInput__Output, _panel_panelUserEditResponse>;
  
  PanelKeys: grpc.handleUnaryCall<_panel_panelKeysInput__Output, _panel_panelKeysResponse>;
  
  PanelSoft: grpc.handleUnaryCall<_panel_panelSoftInput__Output, _panel_panelSoftResponse>;
  
  PanelSoftEdit: grpc.handleUnaryCall<_panel_panelSoftEditInput__Output, _panel_panelSoftEditResponse>;
  
  PanelStats: grpc.handleUnaryCall<_panel_panelStatsInput__Output, _panel_panelStatsResponse>;
  
  PanelUsers: grpc.handleUnaryCall<_panel_panelUsersInput__Output, _panel_panelUsersResponse>;
  
}

export interface PanelServiceDefinition extends grpc.ServiceDefinition {
  AddKey: MethodDefinition<_panel_addKeyInput, _panel_addKeyResponse, _panel_addKeyInput__Output, _panel_addKeyResponse__Output>
  AddSoft: MethodDefinition<_panel_addSoftInput, _panel_addSoftResponse, _panel_addSoftInput__Output, _panel_addSoftResponse__Output>
  PanelEditKey: MethodDefinition<_panel_panelKeyEditInput, _panel_panelKeyEditResponse, _panel_panelKeyEditInput__Output, _panel_panelKeyEditResponse__Output>
  PanelEditUser: MethodDefinition<_panel_panelUserEditInput, _panel_panelUserEditResponse, _panel_panelUserEditInput__Output, _panel_panelUserEditResponse__Output>
  PanelKeys: MethodDefinition<_panel_panelKeysInput, _panel_panelKeysResponse, _panel_panelKeysInput__Output, _panel_panelKeysResponse__Output>
  PanelSoft: MethodDefinition<_panel_panelSoftInput, _panel_panelSoftResponse, _panel_panelSoftInput__Output, _panel_panelSoftResponse__Output>
  PanelSoftEdit: MethodDefinition<_panel_panelSoftEditInput, _panel_panelSoftEditResponse, _panel_panelSoftEditInput__Output, _panel_panelSoftEditResponse__Output>
  PanelStats: MethodDefinition<_panel_panelStatsInput, _panel_panelStatsResponse, _panel_panelStatsInput__Output, _panel_panelStatsResponse__Output>
  PanelUsers: MethodDefinition<_panel_panelUsersInput, _panel_panelUsersResponse, _panel_panelUsersInput__Output, _panel_panelUsersResponse__Output>
}
