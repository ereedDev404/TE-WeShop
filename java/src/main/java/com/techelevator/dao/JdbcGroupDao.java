package com.techelevator.dao;

import com.techelevator.exception.DaoException;
import com.techelevator.model.Group;
import com.techelevator.model.NewGroupDto;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.jdbc.CannotGetJdbcConnectionException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.rowset.SqlRowSet;
import org.springframework.stereotype.Component;

@Component
public class JdbcGroupDao implements GroupDao{
    private final JdbcTemplate jdbcTemplate;

    public JdbcGroupDao(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public Group getGroupById(int id) {
        //TODO: add functionality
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
        return group;
    }

    @Override
    public Group createGroup(NewGroupDto newGroupDto) {
        //TODO: add functionality
        Group group = null;
        String sql = "insert into group_table (group_name, invite_code, created_by, created_at) values (?,?,?,?) returning group_id";
        try {
            int GroupId = jdbcTemplate.queryForObject(sql, int.class,
                    newGroupDto.getGroupName(),
                    newGroupDto.getInviteCode(),
                    newGroupDto.getCreatedBy(),
                    newGroupDto.getCreatedAt());
            group = getGroupById(GroupId);
        } catch (CannotGetJdbcConnectionException e) {
            throw new DaoException("Unable to connect to server or database", e);
        } catch (DataIntegrityViolationException e) {
            throw new DaoException("Data integrity violation", e);
        }
        return group;
    }

    private Group mapRowToGroup(SqlRowSet rs) {
        Group group = new Group();
        group.setGroupId(rs.getInt("group_id"));
        group.setGroupName(rs.getString("group_name"));
        group.setInviteCode(rs.getString("invite_code"));
        group.setCreatedBy(rs.getInt("created_by"));
        group.setCreatedAt(rs.getString("created_at"));
        return group;
    }
}