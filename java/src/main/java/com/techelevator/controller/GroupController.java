package com.techelevator.controller;

import com.techelevator.dao.GroupDao;
import com.techelevator.dao.ShoppingListDao;
import com.techelevator.dao.UserDao;
import com.techelevator.exception.DaoException;
import com.techelevator.model.Group;
import com.techelevator.model.NewGroupDto;
import com.techelevator.model.ShoppingList;
import com.techelevator.model.User;
import org.springframework.http.HttpStatus;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.security.Principal;
import java.util.ArrayList;
import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api/group")
public class GroupController {
    private GroupDao groupDao;
    private ShoppingListDao shoppingListDao;
    private UserDao userDao;

    public GroupController(GroupDao groupDao, ShoppingListDao shoppingListDao, UserDao userDao) {
        this.groupDao = groupDao;
        this.shoppingListDao = shoppingListDao;
        this.userDao = userDao;
    }

    @RequestMapping(path = "/{id}", method = RequestMethod.GET)
    public Group getGroup(@PathVariable int id) {
        return groupDao.getGroupById(id);
    }

    @PreAuthorize("isAuthenticated()")
    @RequestMapping(method = RequestMethod.POST)
    public Group createGroup(@RequestBody NewGroupDto newGroupDto, Principal principal) {
        User currentUser = userDao.getUserByUsername(principal.getName());
        return groupDao.createGroup(newGroupDto, currentUser.getId());
    }

    @RequestMapping(path = "/{id}/lists", method = RequestMethod.GET)
    public List<ShoppingList> getLists(@PathVariable int id) {
        return shoppingListDao.getLists(id);
    }

    @GetMapping(path = "/groups/{userId}")
    public List<Group> getGroups(@PathVariable int userId) {
        List<Group> output = new ArrayList<>();

        try {
            output = groupDao.getGroupsByUserId(userId);
        }
        catch (DaoException e) {
            throw new ResponseStatusException(HttpStatus.INTERNAL_SERVER_ERROR, e.getMessage());
        }
        return output;
    }
}
