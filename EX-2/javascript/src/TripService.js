"use strict"

// Ports (interfaces)
export class SessionPort {
    getLoggedUser() {
        throw new Error('Not implemented')
    }
}

export class TripRepositoryPort {
    findTripsByUser(user) {
        throw new Error('Not implemented')
    }
}

// Adaptador padrão para produção
import UserSession from './UserSession.js'
import TripDAO from './TripDAO.js'

class TripService {
    constructor({ session = UserSession, tripRepository = TripDAO } = {}) {
        this.session = session
        this.tripRepository = tripRepository
    }

    getTripsByUser(user) {
        let tripList = []
        let loggedUser = this.session.getLoggedUser()
        let isFriend = false
        if (loggedUser != null) {
            let friends = user.getFriends()
            for (let i = 0; i < friends.length; i++) {
                let friend = friends[i]
                if (friend == loggedUser) {
                    isFriend = true
                    break
                }
            }
            if (isFriend) {
                tripList = this.tripRepository.findTripsByUser(user)
            }
            return tripList
        } else {
            throw new Error('User not logged in.')
        }
    }
}

export default TripService
