import type * as grpc from '@grpc/grpc-js';
import type { MessageTypeDefinition } from '@grpc/proto-loader';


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
    Soft: MessageTypeDefinition
    panelUsers: MessageTypeDefinition
    panelUsersInput: MessageTypeDefinition
    panelUsersResponse: MessageTypeDefinition
    softResponse: MessageTypeDefinition
  }
}

