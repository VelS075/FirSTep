<?php

    class Route {
        public array $data = [];

        public function draw() {

            return $_SERVER['REQUEST_METHOD'];
            
        }
    }