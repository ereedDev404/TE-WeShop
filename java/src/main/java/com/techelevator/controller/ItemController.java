package com.techelevator.controller;

import com.techelevator.dao.ItemDao;
import com.techelevator.model.Item;
import com.techelevator.model.User;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin
@RequestMapping("/api")
public class ItemController {

    private ItemDao itemDao;

    public ItemController(ItemDao itemDao){
        this.itemDao = itemDao;
    }

    @PutMapping("/lists/{listId}/items/{itemId}")
    public void updateItem(@PathVariable int listId, @PathVariable int itemId, @RequestBody Item updatedItem, Authentication authentication){
        User user = (User) authentication.getPrincipal();
        int currentUserId = user.getId();

        updatedItem.setLastModifiedBy(currentUserId);
        itemDao.updateItem(listId, itemId, updatedItem);
    }


    @DeleteMapping("/lists/{listId}/items/{itemId}")
    public void deleteItemFromList(@PathVariable int listId, @PathVariable int itemId){
        itemDao.deleteItem(listId, itemId);
    }
}
