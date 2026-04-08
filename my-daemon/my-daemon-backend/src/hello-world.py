#!/usr/bin/env python

import sys
from socketserver import ThreadingMixIn
from xmlrpc.server import SimpleXMLRPCRequestHandler, SimpleXMLRPCServer

text = ""

def set_text(new_text):
	global text
	text = new_text
	return text

def get_text():
	tmp = ""
	if str(text):
		tmp = text
	else:
		tmp = "No text set"
	return tmp + " (Python)"

def get_text_application_node():
	tmp = ""
	if str(text):
		tmp = text
	else:
		tmp = "No text set"
	return tmp

def get_message(name):
	if str(name):
		return "Hello " + str(name) + ", welcome to PolyScope!"
	else:
		return "No name set"


class MultithreadedSimpleXMLRPCServer(ThreadingMixIn, SimpleXMLRPCServer):
	pass

class RequestHandler(SimpleXMLRPCRequestHandler):
    rpc_paths = ("/",)

server = MultithreadedSimpleXMLRPCServer(("0.0.0.0", 40405))
server.RequestHandlerClass.protocol_version = "HTTP/1.1"
server.register_function(set_text, "set_text")
server.register_function(get_text, "get_text")
server.register_function(get_text_application_node, "get_text_application_node")
server.register_function(get_message, "get_message")
server.serve_forever()
