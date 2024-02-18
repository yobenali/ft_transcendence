export class GrpDto{
    ownerID: number;
    grpName: string;
    grpImg: string;
    code? : string
    type: any
}

export class JoinDto{
    code?: string;
    grpName: string;
    joininID: number;
}

export class GrpModifDto{
    ownerID?: number;
    grpName?: string;
    grpImg?: string;
    code?:  string;
    joininID?: number
    newState?: string
}

export class BanDto{
    bannedID: number
    baningID: number
    grpName:  string
    banTime?: Date | string
}

export class MembersDto{
    id:    number
    login: string
    image: string
    name:  string
}