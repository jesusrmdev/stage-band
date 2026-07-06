# Use Cases — StageBand

## Auth
| ID | Use Case | Actor |
|----|----------|-------|
| UC-01 | Register with email/password | Unregistered user |
| UC-02 | Login with email/password | Registered user |
| UC-03 | Login with Google OAuth | Registered user |
| UC-04 | Logout | Authenticated user |
| UC-05 | Recover password | Registered user |

## Bands
| ID | Use Case | Actor |
|----|----------|-------|
| UC-06 | Create band (creator becomes OWNER) | Authenticated user |
| UC-07 | List user's bands | Authenticated user |
| UC-08 | Select active band | Authenticated user |
| UC-09 | Edit band | Owner / Member |
| UC-10 | Delete band | Owner |
| UC-11 | Transfer ownership | Owner |

## Members
| ID | Use Case | Actor |
|----|----------|-------|
| UC-12 | Invite member by email | Owner |
| UC-13 | Accept invitation | Invited user |
| UC-14 | Reject invitation | Invited user |
| UC-15 | List band members | Owner / Member |
| UC-16 | Leave band | Owner / Member |

## Rehearsals
| ID | Use Case | Actor |
|----|----------|-------|
| UC-17 | Create rehearsal | Owner / Member |
| UC-18 | List rehearsals | Owner / Member |
| UC-19 | Edit rehearsal | Owner / Member |
| UC-20 | Delete rehearsal | Owner / Member |

## Gigs
| ID | Use Case | Actor |
|----|----------|-------|
| UC-21 | Create gig | Owner / Member |
| UC-22 | List gigs | Owner / Member |
| UC-23 | Edit gig | Owner / Member |
| UC-24 | Delete gig | Owner / Member |

## Songs (Repertoire)
| ID | Use Case | Actor |
|----|----------|-------|
| UC-25 | Create song | Owner / Member |
| UC-26 | List songs | Owner / Member |
| UC-27 | Edit song | Owner / Member |
| UC-28 | Delete song | Owner / Member |

## Setlists
| ID | Use Case | Actor |
|----|----------|-------|
| UC-29 | Create setlist for a gig | Owner / Member |
| UC-30 | Reorder songs in setlist | Owner / Member |
| UC-31 | Remove song from setlist | Owner / Member |
| UC-32 | View setlist for a gig | Owner / Member |

## Tools
| ID | Use Case | Actor |
|----|----------|-------|
| UC-33 | Create external tool link | Owner / Member |
| UC-34 | List tools | Owner / Member |
| UC-35 | Edit tool | Owner / Member |
| UC-36 | Delete tool | Owner / Member |
