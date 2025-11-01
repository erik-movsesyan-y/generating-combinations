export interface BuiltItem {
  code: string;
  prefix: string;      
  typeIndex: number;   
  seqNum: number;      
}

export interface GenerateBody {
  items: number[];
  length: number;
}
