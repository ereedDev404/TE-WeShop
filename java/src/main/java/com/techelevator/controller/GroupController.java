package com.techelevator.controller;

import com.techelevator.dao.GroupDao;
import com.techelevator.dao.ShoppingListDao;
import com.techelevator.model.Group;
import com.techelevator.model.NewGroupDto;
import com.techelevator.model.ShoppingList;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping("/api/group")
public class GroupController {
    private GroupDao groupDao;
    private ShoppingListDao shoppingListDao;

    public GroupController(GroupDao groupDao, ShoppingListDao shoppingListDao) {
        this.groupDao = groupDao;
        this.shoppingListDao = shoppingListDao;
    }

    @RequestMapping(path = "/{id}", method = RequestMethod.GET)
    public Group getGroup(@PathVariable int id) {
        return groupDao.getGroupById(id);
    }

    @RequestMapping(method = RequestMethod.POST)
    public Group createGroup(@RequestBody NewGroupDto newGroupDto) {
        return groupDao.createGroup(newGroupDto);
    }

    @RequestMapping(path = "/{id}/lists", method = RequestMethod.GET)
    public List<ShoppingList> getLists(@PathVariable int id) {
        return shoppingListDao.getLists(id);
    }
}
