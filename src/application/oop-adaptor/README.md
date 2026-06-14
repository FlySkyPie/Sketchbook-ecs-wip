# OOP Adaptor

Those instand have following features:

- It's implemented `ISystem`, so it can access cycle life of ECS.
- It's `injectable`, so it can been inject by IoC.
- It's expose some variable, used to keep compatible with legacy code (make variable accessible by instance not refactoring into ECS yet).
- The exposed variable is readonly.

The original implementation is heavy following Paradigm from OOP, but the project furter target is ECS. It's not possible extract all data put into Entity-Component in once, so need a middleware to faking a interface let legacy implementation can access variables, but they actually are in Component or private member of System.
