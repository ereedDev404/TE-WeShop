package com.techelevator.dao;

import com.techelevator.model.Group;
import com.techelevator.model.NewGroupDto;

import java.util.List;

public interface GroupDao {
    Group getGroupById(int id);

    Group createGroup(NewGroupDto newGroupDto, int userId);

    List<Group> getGroupsByUserId(int userId);
}