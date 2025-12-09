package com.techelevator.dao;

import com.techelevator.model.Group;

public interface GroupDao {
    Group getGroupById(int id);

    Group createGroup();
}
