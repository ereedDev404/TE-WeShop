package com.techelevator.controller;

import com.techelevator.dao.GroupDao;
import com.techelevator.model.Group;
<<<<<<< HEAD
import org.springframework.web.bind.annotation.*;
=======
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestMethod;
import org.springframework.web.bind.annotation.RestController;
>>>>>>> 2918b49 (create group and view group)

import java.util.List;

@RestController
<<<<<<< HEAD
@CrossOrigin
=======
>>>>>>> 2918b49 (create group and view group)
@RequestMapping("/api/group")
public class GroupController {
    private GroupDao groupDao;

    public GroupController(GroupDao groupDao) {
        this.groupDao = groupDao;
    }

    @RequestMapping(path = "/{id}", method = RequestMethod.GET)
    public Group getGroup(@PathVariable int id) {
        return groupDao.getGroupById(id);
    }

    @RequestMapping(method = RequestMethod.POST)
    public Group createGroup() {
        return groupDao.createGroup();
    }
}
