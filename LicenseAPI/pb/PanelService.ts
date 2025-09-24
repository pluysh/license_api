import type * as grpc from '@grpc/grpc-js';
import type { MessageTypeDefinition } from '@grpc/proto-loader';

import type { PanelServiceClient as _panel_PanelServiceClient, PanelServiceDefinition as _panel_PanelServiceDefinition } from './panel/PanelService';

type SubtypeConstructor<Constructor extends new (...args: any) => any, Subtype> = {
  new(...args: ConstructorParameters<Constructor>): Subtype;
};

export interface ProtoGrpcType {
  google: {
    protobuf: {
      Timestamp: MessageTypeDefinition
    }
  }
  panel: {
    GenericResponse: MessageTypeDefinition
    JwtAnswer: MessageTypeDefinition
    PanelService: SubtypeConstructor<typeof grpc.Client, _panel_PanelServiceClient> & { service: _panel_PanelServiceDefinition }
    SignInAdminInput: MessageTypeDefinition
    SignInAdminResponse: MessageTypeDefinition
    Soft: MessageTypeDefinition
    addKeyInput: MessageTypeDefinition
    addKeyResponse: MessageTypeDefinition
    addSoftInput: MessageTypeDefinition
    addSoftResponse: MessageTypeDefinition
    panelKeyEditInput: MessageTypeDefinition
    panelKeyEditResponse: MessageTypeDefinition
    panelKeys: MessageTypeDefinition
    panelKeysInput: MessageTypeDefinition
    panelKeysResponse: MessageTypeDefinition
    panelSoft: MessageTypeDefinition
    panelSoftEditInput: MessageTypeDefinition
    panelSoftEditResponse: MessageTypeDefinition
    panelSoftInput: MessageTypeDefinition
    panelSoftResponse: MessageTypeDefinition
    panelStats: MessageTypeDefinition
    panelStatsInput: MessageTypeDefinition
    panelStatsResponse: MessageTypeDefinition
    panelUserEditInput: MessageTypeDefinition
    panelUserEditResponse: MessageTypeDefinition
    panelUsers: MessageTypeDefinition
    panelUsersInput: MessageTypeDefinition
    panelUsersResponse: MessageTypeDefinition
    softResponse: MessageTypeDefinition
  }
}

