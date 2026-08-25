# Prompt log — AI-assisted development

This is the actual sequence of prompts given to Claude Code to build and
refine this clone against the reference
(https://airbnb-clone-umber-two.vercel.app). Quoted verbatim, including
typos, in the order they were given. Screenshots/screen recordings that
accompanied a prompt are noted inline; their content isn't reproduced here.

Earlier sessions (not shown here) established the base clone — the listing
page, Photo Tour, and Lightbox components, the reference site identification,
and a first pass at layout/spacing. What follows is the refinement pass.

---

1. "still some scrolling effect is missing in photo tour section check in reference"

2. (asked which specific scroll effect was missing) "i do't know just make it like reference web page"

3. "check pixel by pixels what is diffrence in your given clone and reference web page and change it"

4. "bookingCard is sticky till celedar boundry"

5. *(screenshot: clone showing calendar section)* "till this point"

6. "don't go in other port 3000 it is different"

7. "bookingCard section is small in the web page of reference and it is sticky till calendar boundry"

8. "don't leave space in left area after calendar section as shown in reference web page"

9. *(two screenshots: reference vs. clone, "Overall rating" area)* "first is from reference and second is from your clone can tell the diffrence right so fix that diffrerence"

10. "increase size of that middle rating as in reference also add space and horizontal line between calendar and review section as in reference \nfirst check in reference and then change"

11. "photo tour section is also different check it out from refernce and also change it accordingly"

12. "i want you to compare both clone and actual web page and give what is different"

13. *(screenshot: rating-breakdown grid + tag chips)* "add vertical line like actual web page and make big same as reference and also remove extra: Decor2 Indoor spaces2 Location2"

14. *(screen recording of Photo Tour scrolling)* "this what happening in scrolling of photo tour can you see the left side"

15. "last check if anything remains change than we will move forward"

16. "1. both the URL has same web page\n2. Airbnb-Clone App Assignment\n\n3,4 and 5  do it"

17. *(PDF: the assignment brief)* "we have done most of the part right from this Assignment"

18. "just give me 2 and 3"

19. *(pasted contents of another architecture-diagram.svg from a different location)* "what about this architecture?"

20. "no no architecture diagram make it proper"

21. "so everything is done ? nothing is remainning from assignment right?"

22. *(screen recording of the reference's AmenitiesModal)* "this is how aminities is looking visually in reference web page\nfix 2 also\nno need for 3"

23. "make AmenitiesModal proper it is not proper if need i can give you another video of it"

24. *(second screen recording of the AmenitiesModal, scrolled through fully)*

25. "so now what remains"

26. *(screen recording hovering every clickable element on the reference page)* "i made again video of whole web page so make sure to follow my mouse pointer i hover it on all the click  me buttons i show"

27. "now build zip if everything is done"

28. "What was the most difficult part of this assignment for you? Walk us through the problem, what you tried, and how you solved it (or how far you got)\nRecord up to 2:30\nRecords right here in your browser. A friendly 3-2-1 counts you in."

29. "yes" *(tailor the draft answer to sound like the candidate, not the AI)*

30. "yes trim it down for me"

31. "in AGENTS.md add cloude code also"

32. "also check ARCHITECTURE.md and README.md if any change is needed then commit it"

33. "restart localhost server i want look one last time"

34. "rebuild the zip file"

35. "make a proper prompt.md file for what proper prompt i have given to you for making this clone"

---

## What this sequence actually looked like in practice

Almost every numbered prompt above triggered the same loop, not a single
edit: open the reference and the clone side by side, diff computed styles or
DOM structure (screenshots were unreliable in the coding sandbox — see
`AGENTS.md`), find the concrete mismatch, fix it, re-verify live, `tsc`
+ `eslint`, then commit. Several prompts (7, 10, 13, 14, 22, 26) came with a
screenshot or screen recording because a description alone wasn't enough to
pin down the exact difference — those recordings, not guesses, are what
surfaced real bugs like the Photo Tour's missing `sticky` category labels,
the Lightbox opening from the wrong entry point, and the AmenitiesModal
missing icons entirely.
