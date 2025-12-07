using System;
using Microsoft.AspNetCore.Identity;

namespace API.Models;

public class AppUser:IdentityUser
{
 public String? FullName { get; set; }
 public String? ProfileImage { get; set; }

}
