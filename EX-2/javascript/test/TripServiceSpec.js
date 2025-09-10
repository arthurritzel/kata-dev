"use strict"

import chai from 'chai'
import TripService, { SessionPort, TripRepositoryPort } from '../src/TripService.js'
const {expect} = chai

import User from '../src/User.js'
import sinon from 'sinon'

describe('TripService', () => {
    let user, friend, notFriend
    beforeEach(() => {
        user = new User()
        friend = new User()
        notFriend = new User()
    })

    function makeService({loggedUser, friends = [], trips = []}) {
        const session = new class extends SessionPort {
            getLoggedUser() { return loggedUser }
        }
        const tripRepository = new class extends TripRepositoryPort {
            findTripsByUser(u) { return trips }
        }
        user.getFriends = () => friends
        return new TripService({ session, tripRepository })
    }

    it('deve lançar erro se não estiver logado', () => {
        const service = makeService({ loggedUser: null })
        expect(() => service.getTripsByUser(user)).to.throw('User not logged in.')
    })

    it('deve retornar lista vazia se logado mas não for amigo', () => {
        const service = makeService({ loggedUser: notFriend, friends: [] })
        expect(service.getTripsByUser(user)).to.eql([])
    })

    it('deve retornar viagens se logado e for amigo', () => {
        const trips = ['trip1', 'trip2']
        const service = makeService({ loggedUser: friend, friends: [friend], trips })
        expect(service.getTripsByUser(user)).to.eql(trips)
    })
})
