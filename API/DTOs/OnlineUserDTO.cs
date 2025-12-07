using System;

namespace API.DTOs;

public class OnlineUserDTO
{
    public String? Id { get; set; }
    public String? ConnectionId { get; set; }
    public String? UserName { get; set; }
    public String? FullName { get; set; }
    public String? ProfilePicture { get; set; }
    public bool IsOnline { get; set; }
    public int UnreadCount { get; set; }

}
