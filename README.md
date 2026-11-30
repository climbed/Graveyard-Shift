# Graveyard-Shift

Web Exploitation CTF Challenge designed for LUG@UIC x WiCys HackOWeen

**Challenge Title:** Graveyard Shift
**Category:** Web Exploit
**Difficulty:** Beginner/Intermediate
**Author:** github.com/climbed
**Github Path:** /academic-years/2026-2027/challenges/web-exploit/graveyard-shift
**Docker required?:** Yes
**Tested:** Yes





**---Docker Commands—**
docker build -t hackoween .
docker run --rm -p 3001:8080 hackoween   




**---DESCRIPTION (internal)---**

simple room designed to teach players about JWT secrets.



**---PROMPT (student facing)---**

Tux's Midnight Market just deployed their new website! However the site is haunted by a spooky security flaw, can you uncover the secret? ;)



**---HINTS---**

1.) How does the website know if we are staff?

2.) My friend json said he knows a secret...

3.) Why can't we just change "role" to "admin"?

4.) What is HS256? Could this potentially be insecure?

5.) Where does the authorization take place?

6.) Bears are scary…



