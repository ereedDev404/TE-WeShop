package com.techelevator.controller;

import com.techelevator.dao.GroupDao;
import com.techelevator.model.Group;
import com.techelevator.model.NewGroupDto;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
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

    @ResponseStatus(HttpStatus.CREATED)
    @RequestMapping(method = RequestMethod.POST)
    public Group createGroup(@Valid @RequestBody NewGroupDto newGroupDto) {
        return groupDao.createGroup(newGroupDto);
    }
}
