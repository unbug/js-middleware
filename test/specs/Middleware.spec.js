'use strict';
import {MiddlewareManager} from '../../lib/Middleware';
import Person from '../person/Person';
import WalkMiddleware from '../middlewares/WalkMiddleware';
import {PersonMiddleware1, PersonMiddleware2, PersonMiddleware3} from '../middlewares/PersonMiddleware';

describe('Middleware: ', () => {
  let person;
  let middlewareManager;

  beforeEach(() => {
    person = new Person();
    middlewareManager = new MiddlewareManager(person);
  });

  afterEach(() => {
    person = null;
    middlewareManager = null;
  });

  describe('middleware function: ', () => {
    it('should apply the middlweare function', () => {
      middlewareManager.use('walk', WalkMiddleware);
      const newStep = 3;
      person.walk(newStep);
      return assert.equal(person.step, newStep + 1);
    });
  });

  describe('middleware object: ', () => {
    it('should apply the middlweare object', () => {
      middlewareManager.use(PersonMiddleware1);
      const step = person.step;
      const newStep = 3;
      person.walk(newStep);
      person.speak('hello');
      assert.equal(person.step, newStep + 1);
      assert.isTrue(/from middleware/g.test(person.word));
    });
  });

  describe('middlewareMethods: ', () => {
    it('should apply the middlweare object', () => {
      middlewareManager.use(new PersonMiddleware2());
      const newStep = 3;
      person.walk(newStep);
      person.speak('hello');
      assert.equal(person.step, newStep + 1);
      assert.isTrue(/from middleware/g.test(person.word));
    });
  });

  describe('empty middleware object: ', () => {
    // issue #7: use({}) used to throw "push is not a function"
    it('should ignore an empty middleware object', () => {
      const ownBefore = Object.keys(person).length;
      middlewareManager.use({});
      person.walk(3);
      assert.equal(person.step, 3);
      assert.equal(Object.keys(person).length, ownBefore);
    });

    it('should still apply a valid middleware object passed next to an empty one', () => {
      middlewareManager.use({}, PersonMiddleware1);
      person.walk(3);
      assert.equal(person.step, 4);
    });
  });

  describe('middleware object with private method: ', () => {
    it('should apply the middlweare object', () => {
      middlewareManager.use(new PersonMiddleware3());
      const newStep = 3;
      person.walk(newStep);
      person.speak('hello');
      assert.equal(person.step, newStep + 1);
      assert.isTrue(/from middleware/g.test(person.word));
    });
  });
});
