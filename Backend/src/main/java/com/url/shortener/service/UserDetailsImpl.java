package com.url.shortener.service;

// Tumhari custom User entity import ho rahi hai
import com.url.shortener.models.User;

// Lombok annotations (boilerplate code hatane ke liye)
import lombok.Data;
import lombok.NoArgsConstructor;

// Nullable annotation (optional return ke liye)

// Spring Security ke classes
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

// Java utility classes
import java.util.Collection;
import java.util.Collections;

// Lombok: getters, setters, toString, equals auto generate
@Data

// Lombok: default constructor generate karega
@NoArgsConstructor

// IMPORTANT: Ye class Spring Security ke UserDetails ko implement kar rahi hai
public class UserDetailsImpl implements UserDetails  {

    // Serialization ke liye (Java best practice)
    private static final long serialVersionUID = 1L;

    // User ka unique ID
    private Long id;

    // Login ke liye username
    private String username;

    // User ka email (optional use)
    private String email;

    // Encrypted password
    private String password;

    // Roles / authorities (ROLE_USER, ROLE_ADMIN)
    private Collection<? extends GrantedAuthority> authorities;


    // Parameterized constructor (object create karne ke liye)
    public UserDetailsImpl(Long id, String username, String email, String password, Collection<? extends GrantedAuthority> authorities) {
        this.id = id;
        this.username = username;
        this.email = email;
        this.password = password;
        this.authorities = authorities;
    }


    // 🔥 MOST IMPORTANT METHOD
    // Ye method User entity ko UserDetailsImpl me convert karta hai
    public static UserDetailsImpl build (User user)
    {
        // User ke role ko Spring Security format me convert kar rahe hain
        GrantedAuthority authority = new SimpleGrantedAuthority(user.getRole());

        // User entity → UserDetailsImpl object
        return new UserDetailsImpl(
                user.getId(),          // user ID
                user.getUsername(),   // username
                user.getEmail(),      // email
                user.getPassword(),   // password (encrypted)
                Collections.singleton(authority) // single role ko list me convert
        );
    }


    // User ke roles return karega
    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return authorities;
    }


    // Password return karega (authentication ke liye use hota hai)
    @Override
    public String getPassword() {
        return password;
    }


    // Username return karega (login ke liye use hota hai)
    @Override
    public String getUsername() {
        return username;
    }


    // Account expire nahi hua (true = valid)
    @Override
    public boolean isAccountNonExpired() {
        return true;
    }


    // Account locked nahi hai
    @Override
    public boolean isAccountNonLocked() {
        return true;
    }


    // Credentials (password) expire nahi hue
    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }


    // Account enabled hai (active user)
    @Override
    public boolean isEnabled() {
        return true;
    }
}