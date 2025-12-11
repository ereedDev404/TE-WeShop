package com.techelevator.dao;

import com.techelevator.model.Group;
import com.techelevator.model.NewGroupDto;

public interface GroupDao {
    Group getGroupById(int id);

    Group createGroup(NewGroupDto newGroupDto);

    int removeGroupById(int id);
}