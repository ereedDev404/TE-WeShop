package com.techelevator.dao;

<<<<<<< HEAD
import com.techelevator.model.Group;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class JdbcGroupDao implements GroupDao{

=======
import com.techelevator.exception.DaoException;
import com.techelevator.model.Group;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.stereotype.Component;

public class JdbcGroupDao implements GroupDao{
>>>>>>> 2918b49 (create group and view group)
    private final JdbcTemplate jdbcTemplate;

    public JdbcGroupDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public Group getGroupById(int id) {
        //TODO: add functionality
<<<<<<< HEAD
=======
        Group group = null;
        String sql = "select * from group where group_id = ?;";
        try {
            SqlRowSet results = jdbcTemplate.queryForRowSet(sql, id);
            if (results.next()) {
                group = mapRowToGroup(results);
            }
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        }
>>>>>>> 2918b49 (create group and view group)
        return null;
    }

    @Override
    public Group createGroup() {
        //TODO: add functionality
<<<<<<< HEAD
        return null;
    }
}
=======
        Group group = null;
        String sql = "insert into group |PLACEHOLDER TEXT| values |PLACEHOLDER TEXT| returning group_id";
        try {
            int GroupId = jdbcTemplate.queryForObject(sql, int.class);
            group = getGroupById(GroupId);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (DataIntegrityViolationException e) {
            throw new DaoException("Data integrity violation", e);
        }
        return group;
    }

    private Group mapRowToGroup() {
        Group group = new Group();
        return group;
    }
}
>>>>>>> 2918b49 (create group and view group)
