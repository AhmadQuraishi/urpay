//@flow

export type GroupDetailsType = {
  title: string,
  img: string,
  groupMembers: {},
};
export type GroupMemberType = {
  fullName: string,
  img: string,
  partyId: string,
};
export type AddGroupContextType = {
  groupDetails: GroupDetailsType,
  groupDetailsSetter: (arg: GroupDetailsType) => void,
  setActiveStep: (arg: number) => void,
  groupMembers: Array<GroupMemberType>,
  updateGroupMember: (args: Array<GroupMemberType>) => void,
  setSelectedGroup: (req: any) => void,
  selectedGroup: Array<any>,
  isItemInGroup: (item: GroupMemberType) => boolean,
  getCurrentGroupMembersRef: () => Array<GroupMemberType>,
  onGroupCreation: () => void,
  openNewNumber: () => void,
  setGroupList: (list: Array<any>) => void,
};
