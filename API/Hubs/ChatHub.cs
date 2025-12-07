using System;
using System.Collections.Concurrent;
using API.Data;
using API.DTOs;
using API.Extenions;
using API.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.SignalR;
using Microsoft.EntityFrameworkCore;
<<<<<<< HEAD
=======
using Microsoft.VisualBasic;
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e

namespace API.Hubs;

[Authorize]
public class ChatHub(UserManager<AppUser> userManager, AppDbContext context) : Hub
{
    public static readonly ConcurrentDictionary<string, OnlineUserDTO> onlineUsers = new();
    public override async Task OnConnectedAsync()
    {
        var httpContext = Context.GetHttpContext();
        var receiverId = httpContext?.Request.Query["senderId"].ToString();
        var userName = Context.User!.Identity!.Name;
        var currentUser = await userManager.FindByNameAsync(userName!);
        var connectionId = Context.ConnectionId;
        if (onlineUsers.ContainsKey(userName!))
        {
            onlineUsers[userName!].ConnectionId = connectionId;
        }
        else
        {
            var user = new OnlineUserDTO
            {
                ConnectionId = connectionId,
                UserName = userName,
                ProfilePicture = currentUser!.ProfileImage,
                FullName = currentUser!.FullName
            };
            onlineUsers.TryAdd(userName!, user);
            await Clients.AllExcept(connectionId).SendAsync("Notify", currentUser);
        }
        if (!string.IsNullOrEmpty(receiverId))
        {
            await LoadMessage(receiverId);
        }
<<<<<<< HEAD
        await Clients.All.SendAsync("OnlineUser", await GetAllUser());
    }

    public async Task LoadMessage(string recepientId, int pageNumber = 1)
=======
        await Clients.All.SendAsync("onlineUser", await GetAllUser());
    }
    
    public async Task LoadMessage(string recepientId,int pageNumber=1)
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
    {
        int pageSize = 10;
        var username = Context.User!.Identity!.Name;
        var currentUser = await userManager.FindByNameAsync(username!);
        if (currentUser is null)
        {
            return;
        }
        List<MessageResponseDTO> messages = await context.Messages.Where(x => x.ReceiverId == currentUser!.Id
        && x.SenderId == recepientId || x.SenderId == currentUser!.Id && x.ReceiverId == recepientId)
        .OrderByDescending(x => x.CreatedAt)
        .Skip((pageNumber - 1) * pageSize)
        .Take(pageSize)
        .OrderBy(x => x.CreatedAt)
        .Select(x => new MessageResponseDTO
        {
            Id = x.Id,
            Content = x.Content,
            CreatedDate = x.CreatedAt,
            ReceiverId = x.ReceiverId,
<<<<<<< HEAD
            SenderId = x.SenderId,
            FileName = x.FileName,
            FilePath = x.FilePath,
            FileType = x.FileType,
            FileSize = x.FileSize
        })
        .ToListAsync();
        foreach (var message in messages)
        {
            var msg = await context.Messages.FirstOrDefaultAsync(x => x.Id == message.Id);
=======
            SenderId = x.SenderId
        })
        .ToListAsync();
        foreach(var message in messages)
        {
            var msg = await context.Messages.FirstOrDefaultAsync(x => x.Id==message.Id);
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
            if (msg != null && message.ReceiverId == currentUser.Id)
            {
                msg.IsRead = true;
                await context.SaveChangesAsync();
            }
<<<<<<< HEAD
        }
        await Clients.User(currentUser.Id)
            .SendAsync("ReceiveMessageList", messages);
=======
            await Clients.User(currentUser.Id)
            .SendAsync("ReceiveMessageList", message);
        }
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
    }
    public async Task SendMessage(MessageRequestDTO message)
    {
        var senderId = Context.User!.Identity!.Name;
        var receiverId = message.ReceiverId;

        var newMsg = new Message
        {
            Sender = await userManager.FindByNameAsync(senderId!),
            Receiver = await userManager.FindByIdAsync(receiverId!),
            IsRead = false,
<<<<<<< HEAD
            CreatedAt = DateTime.UtcNow,
            Content = message.Content,
            FileName = message.FileName,
            FilePath = message.FilePath,
            FileType = message.FileType,
            FileSize = message.FileSize
=======
            // CreatedAt = DateTime.UtcNow,
            CreatedAt = DateTime.UtcNow,
            Content = message.Content
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
        };
        context.Messages.Add(newMsg);
        await context.SaveChangesAsync();
        await Clients.User(receiverId!).SendAsync("ReceiveNewMessage", newMsg);

    }
<<<<<<< HEAD

=======
    
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
    public async Task NotifyTyping(string recepientUserName)
    {
        var senderUserName = Context.User!.Identity!.Name;
        if (senderUserName is null)
        {
            return;
        }
        var connectionId = onlineUsers.Values.FirstOrDefault(x => x.UserName == recepientUserName)?.ConnectionId;
<<<<<<< HEAD
        if (connectionId != null)
        {
            await Clients.Client(connectionId).SendAsync("NotifyTypingToUser", senderUserName);
=======
        if(connectionId != null)
        {
            await Clients.Client(connectionId).SendAsync("NotifyTypingToUser",senderUserName);
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
        }

    }

    public override async Task OnDisconnectedAsync(Exception? exception)
    {
        var username = Context.User!.Identity!.Name;
        onlineUsers.TryRemove(username!, out _);
<<<<<<< HEAD
        await Clients.All.SendAsync("OnlineUsers", await GetAllUser());
=======
        await Clients.All.SendAsync("OnlineUsers",await GetAllUser());
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
    }
    private async Task<IEnumerable<OnlineUserDTO>> GetAllUser()
    {
        var username = Context.User!.GetUserName();
        var onlineUsersSet = new HashSet<string>(onlineUsers.Keys);
        var users = await userManager.Users.Select(u => new OnlineUserDTO
        {
            Id = u.Id,
            UserName = u.UserName,
            FullName = u.FullName,
            ProfilePicture = u.ProfileImage,
            IsOnline = onlineUsersSet.Contains(u.UserName!),
            UnreadCount = context.Messages.Count(x => x.ReceiverId == username && x.SenderId == u.Id && !x.IsRead)
        }).OrderByDescending(u => u.IsOnline).ToListAsync();

        return users;
    }
<<<<<<< HEAD

=======
>>>>>>> a404c1fa6181643d463c0ba8479dff5a4944498e
}
