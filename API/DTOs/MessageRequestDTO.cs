using System;

namespace API.DTOs;

public class MessageRequestDTO
{
    public int Id { get; set; }
    public string? SenderId { get; set; }
    public string? ReceiverId { get; set; }
    public string? Content { get; set; }
    public bool IsRead { get; set; }
    public DateTime CreatedDate{ get; set; }
<<<<<<< HEAD
    public string? FileName { get; set; }
    public string? FilePath { get; set; }
    public string? FileType { get; set; }
    public long? FileSize { get; set; }
=======
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
}
